# -*- coding: utf-8 -*-
"""
Proof for `check_canonical_host` in scripts/audit.py, added 2026-10-05 with the
check itself.

WHAT WENT WRONG, read off production that day. `SITE_URL` in
src/content/company.ts is the apex `https://pixelettetech.com` and every
canonical, og:url, sitemap entry, `robots.txt` sitemap line and JSON-LD `@id`
on the site is built from it. The site was being served on
`www.pixelettetech.com`, and the apex answered `308` to that `www` host:

    $ curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' https://pixelettetech.com/
    308 https://www.pixelettetech.com/

So every canonical on the site named a URL that redirects. GO-LIVE-CHECKLIST.md
had carried "confirm the production domain matches SITE_URL" as a manual line
since before launch; the check exists because that line was never ticked.

WHY THE NETWORK HALF IS STUBBED HERE. The defect above is a hosting setting,
and the point of fixing it is that the live apex stops answering 308 — so a
test that asserts against the real host asserts something intended to change,
and would start failing the moment the fix lands. The probe is stubbed instead,
once per branch, which is also what lets this run offline. Pass `--live` to
probe the real host: that is the check being used, not the check being tested,
and it is how to confirm the Vercel change afterwards.

The source half is NOT stubbed: it reads the real SITE_URL out of the real
src/content/company.ts and the real patterns out of the real audit.py, so the
cases below go stale if either changes, which is the intent.

    python verification/2026-10-05/canonical_host_test.py [--live]
"""

import importlib.util
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent

spec = importlib.util.spec_from_file_location("audit", ROOT / "scripts" / "audit.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

SITE_URL = re.search(
    r"^export const SITE_URL = '([^']+)'",
    (ROOT / "src" / "content" / "company.ts").read_text(encoding="utf-8"),
    re.M,
).group(1)
HOST = SITE_URL.split("//", 1)[1].rstrip("/")
OTHER = HOST[4:] if HOST.startswith("www.") else "www." + HOST

failures = []


def case(name, condition, detail=""):
    print("  %-4s %s%s" % ("ok" if condition else "FAIL", name, "" if condition else " — " + detail))
    if not condition:
        failures.append(name)


def page(canonical, og=None):
    """The two declarations as Next renders them, in a minimal document."""
    return (
        '<html><head><link rel="canonical" href="%s"/>'
        '<meta property="og:url" content="%s"/></head><body></body></html>'
        % (canonical, og or canonical)
    )


def with_probe(status, location, pages):
    """Run the check with the network half answering (status, location)."""
    real = audit._probe_without_redirects
    audit._probe_without_redirects = lambda url, timeout=15: (status, location)
    try:
        return audit.check_canonical_host(pages)
    finally:
        audit._probe_without_redirects = real


print(__doc__.strip().splitlines()[0])
print("\nSITE_URL = %s  (host %s)\n" % (SITE_URL, HOST))

print("[1] the host in the markup, with the canonical host serving the site (HTTP 200)")
good = {"/": page(SITE_URL), "/engineering": page(SITE_URL + "/engineering")}
f, n = with_probe(200, "", good)
case("every page agreeing with SITE_URL passes", not f and not n, repr(f + n))

f, n = with_probe(200, "", {"/": page("https://" + OTHER, og=SITE_URL)})
case("one page publishing a foreign canonical host fails", len(f) == 1, repr(f))
case("the failure names the page, the host found and the host wanted",
     f and f[0][0] == "/" and OTHER in f[0][1] and HOST in f[0][1], repr(f))

f, n = with_probe(200, "", {"/": page(SITE_URL, og="https://" + OTHER)})
case("og:url is checked too, not just the canonical", len(f) == 1 and "og:url" in f[0][1], repr(f))

print("\n[2] the host itself, asked for / without following redirects")
f, n = with_probe(308, "https://" + OTHER + "/", good)
case("a 3xx to a different host fails — the 2026-10-05 defect", len(f) == 1, repr(f))
case("the failure says it is a hosting setting, not SITE_URL",
     f and "do NOT edit SITE_URL" in f[0][1], repr(f))

f, n = with_probe(308, SITE_URL + "/", good)
case("a 3xx to the SAME host passes (trailing slash, http to https)", not f, repr(f))

f, n = with_probe(301, "/somewhere", good)
case("a relative redirect resolves against the host and passes", not f, repr(f))

print("\n[3] what the check does when it cannot look")
f, n = with_probe(0, "connection refused", good)
case("an unreachable host does not fail the audit", not f, repr(f))
case("it reports that the check did not run", len(n) == 1 and "NOT checked" in n[0][1], repr(n))

print("\n[4] the check cannot pass vacuously")
f, n = with_probe(200, "", {"/": "<html><head></head><body>no declarations</body></html>"})
case("markup carrying neither declaration fails as inert", len(f) == 1 and "inert" in f[0][1], repr(f))

f, n = with_probe(200, "", {})
case("no pages at all is not this check's failure to report", not f, repr(f))

print("\n[5] the real patterns still match the real markup")
served = ROOT / "verification" / "2026-10-05" / "served_head.html"
if served.exists():
    html = served.read_text(encoding="utf-8")
    found = sum(len(re.findall(p, html)) for p, _ in (
        (r'<link rel="canonical" href="([^"]+)"', ""),
        (r'<meta property="og:url" content="([^"]+)"', ""),
    ))
    case("both declarations found in the captured production markup", found >= 2, "found %d" % found)
else:
    print("  skip served_head.html absent — capture one with:")
    print("       curl -sS https://%s/ | head -c 4000 > verification/2026-10-05/served_head.html" % OTHER)

if "--live" in sys.argv:
    print("\n[live] the real %s, right now" % HOST)
    status, location = audit._probe_without_redirects(SITE_URL + "/")
    print("  HTTP %s%s" % (status, "  ->  " + location if location else ""))
    if status == 0:
        print("  unreachable, so this says nothing either way")
    elif 300 <= status < 400 and location and OTHER in location:
        print("  STILL WRONG: the canonical host redirects to %s. Vercel -> Domains." % OTHER)
    else:
        print("  the canonical host serves the site itself")

print("\n%s" % ("FAIL: %d case(s)" % len(failures) if failures else "PASS: every case"))
sys.exit(1 if failures else 0)
