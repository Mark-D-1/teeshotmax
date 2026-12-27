"use client";

import { useEffect, useRef, useState } from "react";
import { playAdBefore, sharedShotAdUrl } from "@/lib/cinematic-ad";

type Props = {
  shotId: string;
  videoUrl: string;
  posterUrl: string | null;
  /** The vertical cinematic; false for a plain camera video. Only the cinematic gets an ad. */
  isCinematic: boolean;
};

const Icon = ({ id }: { id: string }) => (
  <svg aria-hidden="true">
    <use href={`#i-${id}`} />
  </svg>
);

/** The shared shot's video, with the same controls as the player's own shot page. */
export function ReelPlayer({ shotId, videoUrl, posterUrl, isCinematic }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByViewer = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const removeAd = isCinematic ? playAdBefore(video, sharedShotAdUrl(shotId)) : () => {};
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) pausedByViewer.current = true;
    const screen = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) video.pause();
        else if (!pausedByViewer.current) void video.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    screen.observe(video);
    return () => {
      screen.disconnect();
      removeAd();
    };
  }, [shotId, isCinematic, videoUrl]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByViewer.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };
  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.paused) void video.play().catch(() => {});
  };
  const fullScreen = () => {
    const video = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) void video.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  };
  const seek = (seconds: number) => {
    const video = ref.current;
    if (video?.duration) video.currentTime = Math.min(Math.max(seconds, 0), video.duration);
  };

  return (
    <div className={isCinematic ? "reel" : "reel reel--camera"}>
      <video
        ref={ref}
        src={videoUrl}
        poster={posterUrl ?? undefined}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Video of this shot"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget;
          if (duration) setPercent((currentTime / duration) * 100);
        }}
      />
      <div className="vbar">
        <button className="vbtn" type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
          <Icon id={playing ? "pause" : "tri"} />
        </button>
        <div
          className="track"
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            seek(((e.clientX - r.left) / r.width) * (ref.current?.duration || 0));
          }}
          onKeyDown={(e) => {
            const step = e.key === "ArrowRight" ? 2 : e.key === "ArrowLeft" ? -2 : 0;
            if (!step) return;
            e.preventDefault();
            seek((ref.current?.currentTime ?? 0) + step);
          }}
        >
          <span>
            <i style={{ width: `${percent}%` }} />
          </span>
        </div>
        <button className="vbtn" type="button" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
          <Icon id={muted ? "mute" : "sound"} />
        </button>
        <button className="vbtn" type="button" onClick={fullScreen} aria-label="Full screen">
          <Icon id="full" />
        </button>
      </div>
    </div>
  );
}
