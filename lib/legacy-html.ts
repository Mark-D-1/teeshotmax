import { existsSync } from "fs";
import { readFile } from "fs/promises";
import path from "path";

export type LegacySection = "web" | "m" | "portal";

function safeJoin(dir: string, fileName: string): string | null {
  const full = path.normalize(path.join(dir, fileName));
  if (!full.startsWith(dir)) return null;
  return full;
}

export function resolveLegacyHtmlFile(
  section: LegacySection,
  slug?: string[],
): string | null {
  const dir = path.join(process.cwd(), "content", section);
  if (!existsSync(dir)) return null;

  let fileName: string;
  if (!slug?.length) {
    fileName = "index.html";
  } else {
    const joined = slug.join("/").replace(/\/$/, "");
    if (joined === "index" || joined === "index.html") {
      fileName = "index.html";
    } else if (joined.endsWith(".html")) {
      fileName = joined;
    } else {
      fileName = `${joined}.html`;
    }
  }

  const full = safeJoin(dir, fileName);
  if (!full || !existsSync(/* turbopackIgnore: true */ full)) return null;
  return full;
}

export async function readLegacyHtml(
  section: LegacySection,
  slug?: string[],
): Promise<string | null> {
  const file = resolveLegacyHtmlFile(section, slug);
  if (!file) return null;
  return readFile(/* turbopackIgnore: true */ file, "utf-8");
}

export function htmlResponse(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}