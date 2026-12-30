'use client';

/**
 * The AR/VR hero visual: a looping showcase film.
 *
 * THE FILM IS A VIDEO FROM THE FIRST PAINT. It used to wait until a preference
 * check resolved and, until then, render the poster as an image. A film below
 * the first screen then stayed that image: autoplay does not start an element
 * that is off screen, and a missed check never swapped the image for a video.
 *
 * REDUCED MOTION STILL GETS THE POSTER, NOT THE FILM, once that preference is
 * known. A hero that plays by itself is exactly the kind of unrequested
 * movement the preference exists to stop, so the file is not kept playing.
 * The check is JavaScript rather than a media query, because CSS can stop an
 * animation but cannot stop a video element downloading and playing.
 *
 * IT IS MUTED, LOOPED, INLINE, AND HAS NO AUDIO TRACK AT ALL. Muted and
 * playsInline are what browsers require before they will autoplay anything; an
 * encode with no audio stream means there is nothing that could ever be
 * unmuted, which is the honest version of "this will not make a noise at
 * someone".
 *
 * THE POSTER IS THE FIRST PAINT. It is 22 kB against the film's 3.7 MB, so the
 * hero has its final appearance immediately and the video arrives underneath it
 * rather than leaving a hole.
 *
 * IT CARRIES NO MEANING, DELIBERATELY. Every word on this hero is real text
 * beside it. The film is decorative, so it is aria-hidden - a screen reader
 * announcing a description of it would be repeating what the heading and lead
 * already say.
 */

import { useEffect, useRef, useState } from 'react';

/**
 * PARAMETERISED 2026-09-30 so a second page can use it. Every prop defaults to
 * the AR/VR film's own values, so the existing `<HeroVideo />` call on that page
 * renders exactly what it rendered before - which matters, because the AR/VR
 * page is explicitly excluded from the Engineering revision programme and must
 * not change. The defaults are the contract; adding a caller must not move it.
 */
export function HeroVideo({
  src = '/video/arvr-hero.mp4',
  poster = '/video/arvr-hero-poster.webp',
  width = 720,
  height = 720,
  /** `wide` switches the square slot to 16:9 for landscape footage. */
  variant,
}: {
  src?: string;
  poster?: string;
  width?: number;
  height?: number;
  variant?: 'wide';
} = {}) {
  const wrap = variant === 'wide' ? 'hv-video hv-video--wide' : 'hv-video';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduce(m.matches);
    apply();
    m.addEventListener('change', apply);
    return () => m.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // The property, not only the attribute. Without it some browsers refuse
    // autoplay and leave the poster on screen, which reads as a still.
    video.muted = true;
    const start = () => {
      const attempt = video.play();
      if (attempt) attempt.catch(() => {});
    };
    if (typeof IntersectionObserver === 'undefined') {
      start();
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) start();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  if (reduce) {
    return (
      <div className={wrap}>
        <img
          alt=""
          aria-hidden
          className="hv-video__el"
          height={height}
          src={poster}
          width={width}
        />
      </div>
    );
  }

  return (
    <div className={wrap}>
      <video
        ref={videoRef}
        aria-hidden
        autoPlay
        className="hv-video__el"
        height={height}
        loop
        muted
        playsInline
        poster={poster}
        preload="auto"
        width={width}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

export default HeroVideo;
