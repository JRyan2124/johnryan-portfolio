"use client";

import Image from "next/image";
import { useState } from "react";
import { youtubeThumb } from "@/data/profile";

type Props = { id: string; alt: string; sizes: string; hd?: boolean; className?: string; priority?: boolean };

// YouTube thumbnail. Tries the HD (maxres) version first when asked, and falls back to the
// always-available HQ one if the video has no HD thumbnail.
export function Thumb({ id, alt, sizes, hd, className, priority }: Props) {
  const [src, setSrc] = useState(youtubeThumb(id, hd ? "maxres" : "hq"));
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setSrc(youtubeThumb(id, "hq"))}
    />
  );
}
