/**
 * Homepage hero visual: connected systems moving from A to B.
 * Lines use Deep Forest and Cool Hairline; nodes use Sage Spark.
 */
export function ConnectedPathway() {
  return (
    <div className="pathway" aria-hidden="true">
      <svg viewBox="0 0 520 360" role="img">
        <title>Connected systems moving from A to B</title>
        <path
          d="M48 268 C 120 268, 140 92, 220 92 S 320 268, 392 268 S 470 168, 488 132"
          fill="none"
          stroke="#D4D8D6"
          strokeWidth="2"
        />
        <path
          d="M48 188 C 128 188, 156 248, 236 248 S 330 96, 408 96 S 462 176, 488 208"
          fill="none"
          stroke="#1B4332"
          strokeWidth="2.5"
        />
        {[
          [48, 268],
          [220, 92],
          [392, 268],
          [488, 132],
          [48, 188],
          [236, 248],
          [408, 96],
          [488, 208],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="#52B788" />
        ))}
      </svg>
    </div>
  );
}
