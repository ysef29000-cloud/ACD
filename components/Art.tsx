import type { CSSProperties } from "react";
import type { Media } from "@/lib/projects";

// A media slot. Shows the real image/video when one is set, otherwise a
// designed placeholder in ACD colours so the layout can be judged.

const kindLabel: Record<Media["kind"], string> = {
  reel: "Reel",
  post: "Post",
  brand: "Branding",
  ad: "Ad",
  photo: "Photo",
};

export default function Art({
  name,
  media,
  tone,
  className = "",
  showRatio = true,
}: {
  name: string;
  media: Media;
  tone: number;
  className?: string;
  showRatio?: boolean;
}) {
  const style = (showRatio ? { aspectRatio: media.ratio } : {}) as CSSProperties;
  const cls = `art art--t${tone} art--${media.kind} ${className}`;

  if (media.video) {
    return (
      <div className={cls} style={style}>
        <video className="art__media" src={media.video} poster={media.image} muted loop playsInline preload="none" data-autoplay />
      </div>
    );
  }
  if (media.image) {
    return (
      <div className={cls} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="art__media" src={media.image} alt={name} loading="lazy" />
      </div>
    );
  }

  const words = name.split(" ");
  return (
    <div className={`${cls} art--ph`} style={style} aria-hidden="true">
      <span className="art__shape" />
      <span className="art__shape art__shape--2" />
      <div className="art__top" lang="en" dir="ltr">
        <span>{kindLabel[media.kind]}</span>
        <span>ACD</span>
      </div>
      <div className="art__title" lang="en" dir="ltr">
        {words.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      {media.kind === "reel" && (
        <span className="art__play">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
      )}
      {media.kind === "ad" && (
        <div className="art__cta" lang="en" dir="ltr">
          <small>Sponsored</small>
          <b>Learn more</b>
        </div>
      )}
      {media.kind === "brand" && (
        <div className="art__mono" lang="en">{name.slice(0, 1)}</div>
      )}
      {media.views && (
        <span className="art__views" dir="ltr">
          <svg viewBox="0 0 24 24" width="13" height="13"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          {media.views}
        </span>
      )}
    </div>
  );
}
