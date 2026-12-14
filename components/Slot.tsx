import type { CSSProperties } from "react";
import { slotFile, slots, type SlotId } from "@/lib/images";

// A photo/video slot. Shows the file from /public/img/ when it exists,
// otherwise a black-and-white placeholder that names the file to add.

export default function Slot({
  id,
  alt = "",
  className = "",
  fill = false,
  pixel = false,
}: {
  id: SlotId;
  alt?: string;
  className?: string;
  fill?: boolean;
  pixel?: boolean;
}) {
  const s = slots[id];
  const file = slotFile(id);
  const style = (fill ? {} : { aspectRatio: s.ratio }) as CSSProperties;
  const cls = `slot ${fill ? "slot--fill" : ""} ${pixel ? "slot--pixel" : ""} ${className}`;

  if (file?.video) {
    return (
      <div className={cls} style={style}>
        <video className="slot__media" src={file.src} muted loop playsInline preload="none" data-autoplay />
      </div>
    );
  }
  if (file) {
    return (
      <div className={cls} style={style} data-pixel={pixel ? "" : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="slot__media" src={file.src} alt={alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className={`${cls} slot--ph`} style={style} aria-hidden="true">
      <span className="slot__grain" />
      <span className="slot__label" lang="en" dir="ltr">
        <b>{s.label}</b>
        <small>/img/{id}.jpg</small>
      </span>
    </div>
  );
}
