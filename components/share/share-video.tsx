"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  downloadVideoFile,
  SHARE_VIDEO_FILE_NAME,
  supportsVideoFileShare,
} from "@/lib/share-video";

type Props = {
  videoUrl?: string;
  /** Reload shot and return a fresh signed URL (e.g. after HTTP 403). */
  onRefetchUrl?: () => Promise<string>;
  className?: string;
};

async function downloadWithRefetch(
  url: string,
  onProgress: (percent: number | null) => void,
  onRefetchUrl?: () => Promise<string>,
  signal?: AbortSignal,
): Promise<File> {
  try {
    return await downloadVideoFile(url, onProgress, signal);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.includes("403") && onRefetchUrl) {
      const fresh = await onRefetchUrl();
      return downloadVideoFile(fresh, onProgress, signal);
    }
    throw err;
  }
}

const neverChanges = () => () => {};

export function ShareVideo({
  videoUrl,
  onRefetchUrl,
  className = "",
}: Props) {
  // null until the browser is known: the server cannot tell.
  const canShare = useSyncExternalStore<boolean | null>(neverChanges, supportsVideoFileShare, () => null);
  const [file, setFile] = useState<File | null>(null);
  const [percent, setPercent] = useState<number | null>(null);
  /** Set only when something the player tapped went wrong. */
  const [failed, setFailed] = useState(false);
  /** The background preload failed (CORS, offline…): not an error to show. */
  const [preloadFailed, setPreloadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  // Another video, or another try, starts from nothing.
  const job = `${videoUrl}|${canShare}|${attempt}`;
  const [jobOf, setJobOf] = useState(job);
  if (jobOf !== job) {
    setJobOf(job);
    setFile(null);
    setPercent(null);
    setFailed(false);
    setPreloadFailed(false);
  }

  useEffect(() => {
    if (!videoUrl || !canShare) return;
    const controller = new AbortController();
    void downloadWithRefetch(
      videoUrl,
      setPercent,
      onRefetchUrl,
      controller.signal,
    )
      .then(setFile)
      .catch((error: Error) => {
        if (error.name !== "AbortError") setPreloadFailed(true);
      });
    return () => controller.abort();
  }, [videoUrl, canShare, attempt, onRefetchUrl]);

  const save = useCallback(async () => {
    if (!videoUrl) return;
    setFailed(false);
    try {
      const saved =
        file ??
        (await downloadWithRefetch(videoUrl, setPercent, onRefetchUrl));
      const href = URL.createObjectURL(saved);
      const link = document.createElement("a");
      link.href = href;
      link.download = SHARE_VIDEO_FILE_NAME;
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 60_000);
    } catch {
      setFailed(true);
    }
  }, [videoUrl, file, onRefetchUrl]);

  const share = useCallback(async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
    } catch (error) {
      if ((error as Error).name !== "AbortError") setFailed(true);
    }
  }, [file]);

  if (!videoUrl || canShare === null) return null;

  const progress = percent === null ? "" : ` ${percent}%`;

  if (failed) {
    return (
      <div className={`share-video ${className}`.trim()}>
        <button
          type="button"
          className="share share-video__btn"
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (canShare && !preloadFailed) {
    return (
      <div className={`share-video ${className}`.trim()}>
        <button
          type="button"
          className="share share-video__btn"
          onClick={() => void share()}
          disabled={!file}
        >
          {file ? "Share video" : `Preparing video…${progress}`}
        </button>
        <button
          type="button"
          className="share share-video__btn share-video__btn--secondary"
          onClick={() => void save()}
          disabled={!file}
        >
          Download video
        </button>
      </div>
    );
  }

  return (
    <div className={`share-video ${className}`.trim()}>
      <button type="button" className="share share-video__btn" onClick={() => void save()}>
        {percent !== null && percent < 100
          ? `Downloading…${progress}`
          : "Download video"}
      </button>
      <a
        className="share-video__link"
        href="https://www.facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open Facebook
      </a>
      <a
        className="share-video__link"
        href="https://www.youtube.com/upload"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open YouTube upload
      </a>
    </div>
  );
}