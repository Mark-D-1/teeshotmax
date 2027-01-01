"use client";

import { usePathname } from "next/navigation";

export function CoachingLoadingBack() {
  const pathname = usePathname() || "";
  const match = pathname.match(/^\/m\/coaching\/([^/?#]+)/);
  let id = "";
  if (match) {
    try {
      id = decodeURIComponent(match[1]);
    } catch {
      id = match[1];
    }
  }
  return (
    <div className="coach-loading-top">
      <a className="coach-loading-back" href={id ? "/m/shot-result/" + encodeURIComponent(id) : "/m/my-swings"}>
        <span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </span>
        {id ? "Back to shot result" : "Back to My Swings"}
      </a>
    </div>
  );
}
