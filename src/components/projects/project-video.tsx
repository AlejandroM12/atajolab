"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

interface ProjectVideoProps {
  /** MP4 (H.264); a WebM (VP9) with the same name is offered as a fallback. */
  src: string;
  poster: string;
  posterAlt: string;
  width: number;
  height: number;
  /** Accessible name of the video. */
  title: string;
  playLabel: string;
}

/**
 * Self-hosted walkthrough. Until the visitor asks for it, only the cover image is
 * loaded: the video element (and its file) is created on the first click.
 */
export function ProjectVideo({ src, poster, posterAlt, width, height, title, playLabel }: ProjectVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative overflow-hidden border border-line-strong bg-[#0e0e10]" style={{ aspectRatio: `${width} / ${height}` }}>
      {playing ? (
        <video className="absolute inset-0 size-full" controls autoPlay playsInline preload="auto" poster={poster} aria-label={title}>
          <source src={src} type="video/mp4" />
          <source src={src.replace(/\.mp4$/, ".webm")} type="video/webm" />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={playLabel}
          className="group absolute inset-0 block size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-volt"
        >
          <Image
            src={poster}
            alt={posterAlt}
            fill
            sizes="(min-width: 1024px) 60vw, 94vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-volt text-on-volt shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110 sm:size-24"
          >
            <Play className="size-8 translate-x-0.5 fill-current sm:size-9" />
          </span>
          <span className="label absolute bottom-4 left-4 border border-white/40 bg-black/60 px-3 py-1.5 text-white sm:bottom-5 sm:left-5">
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
