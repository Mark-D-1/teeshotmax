import { api } from "@/lib/api";
import { getUserId } from "@/lib/storage";

const TITLE = "My TeeShot.ai shot";
const errorName = (e: unknown) => (e as { name?: string } | null)?.name;

function showLinkDialog(url: string, message?: string) {
  document.getElementById("shot-share-dialog")?.remove();
  const dialog = document.createElement("dialog");
  dialog.id = "shot-share-dialog";
  dialog.className = "hyb-share-dialog";
  dialog.setAttribute("aria-label", "Share this shot");

  const title = document.createElement("h2");
  title.textContent = "Share this shot";
  const note = document.createElement("p");
  note.setAttribute("role", "status");
  note.textContent = message || "Share or copy this link.";
  const input = document.createElement("input");
  input.type = "text";
  input.readOnly = true;
  input.value = url;
  input.setAttribute("aria-label", "Share link");
  dialog.append(title, note, input);

  const button = (label: string, action: () => void) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", action);
    dialog.appendChild(b);
  };
  if (typeof navigator.share === "function") {
    button("Share link", () => {
      void navigator.share({ title: TITLE, url }).then(
        () => close(),
        (e) => {
          if (errorName(e) !== "AbortError") note.textContent = "Copy the link below to share this shot.";
        },
      );
    });
  }
  button("Copy link", () => {
    void copy(url).then((ok) => {
      note.textContent = ok ? "Link copied" : "Select and copy the link below.";
      if (!ok) {
        input.focus();
        input.select();
      }
    });
  });
  const previous = document.activeElement as HTMLElement | null;
  const close = () => {
    dialog.remove();
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  };
  button("Close", close);
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  document.body.appendChild(dialog);
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

async function copy(url: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    /* try the legacy copy command */
  }
  try {
    const area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Sharing timed out")), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function shareMobileShotLink(shotId: string) {
  const uid = getUserId();
  let url = location.href;
  let published = false;
  if (uid && shotId) {
    try {
      await withTimeout(api.shots.share(uid, shotId), 6000);
      url = location.origin + "/share/" + encodeURIComponent(shotId);
      published = true;
    } catch {
      /* Show a usable copy dialog rather than silently failing. */
    }
  }

  if (!published) {
    showLinkDialog(url, "Could not create a public share link. This link is visible only to you; close this and try sharing again.");
    return;
  }

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: TITLE, url });
      return;
    } catch (e) {
      if (errorName(e) === "AbortError") return;
      // iOS may require another tap after the network request.
      showLinkDialog(url, "Tap Share link to share this shot.");
      return;
    }
  }

  if (await copy(url)) {
    const toast = (window as { teeshotToast?: (m: string) => void }).teeshotToast;
    if (toast) {
      toast("Link copied");
      return;
    }
  }
  showLinkDialog(url);
}

export async function shareMobileShotVideo(file: File | null, shotId: string): Promise<void> {
  if (file && typeof navigator.share === "function") {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      if (errorName(e) === "AbortError") return;
    }
  }
  await shareMobileShotLink(shotId);
}

export function prefersMobileLinkShare(): boolean {
  return typeof navigator.share === "function" &&
    (window.matchMedia("(pointer: coarse)").matches || /iPhone|iPad|iPod|Android/.test(navigator.userAgent));
}
