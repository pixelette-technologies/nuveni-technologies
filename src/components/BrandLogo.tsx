import { company } from '@/content/company';

/** Intrinsic size of the Nuveni lockup, from the SVG viewBox. */
const ARTWORK_WIDTH = 232.76;
const ARTWORK_HEIGHT = 57.38;

/**
 * The Nuveni Technologies lockup: arch device plus wordmark.
 *
 * Two artworks, not one recoloured with a CSS filter. The colour version is
 * drawn for the light header; the light version is the reversed lockup for
 * the Carbon Forest footer.
 *
 * Rendered as <img> rather than inline: it appears on every page twice, so as
 * a file it is fetched once and cached instead of being repeated in every HTML
 * document.
 */
export function BrandLogo({
  variant = 'colour',
  height = 36,
  className,
  alt = company.name,
}: {
  variant?: 'colour' | 'white';
  height?: number;
  className?: string;
  alt?: string;
}) {
  const width = Math.round((height * ARTWORK_WIDTH) / ARTWORK_HEIGHT);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={variant === 'white' ? '/nuveni-technologies-white.svg' : '/nuveni-technologies.svg'}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ width, height }}
    />
  );
}
