/**
 * Decorative hero still. Used on live routes after the leftover purple films
 * were withdrawn. Every word on the hero is real text beside this image.
 */
export function HeroStill({
  src,
  width = 1280,
  height = 720,
}: {
  src: string;
  width?: number;
  height?: number;
}) {
  return (
    <div className="hv-still">
      <img
        alt=""
        aria-hidden
        className="hv-still__el"
        height={height}
        src={src}
        width={width}
      />
    </div>
  );
}

export default HeroStill;
