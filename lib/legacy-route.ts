import {
  type LegacySection,
  htmlResponse,
  readLegacyHtml,
} from "@/lib/legacy-html";

type SlugParams = { slug?: string[] };

export async function GET_LEGACY(
  section: LegacySection,
  params: Promise<SlugParams>,
): Promise<Response> {
  const { slug } = await params;
  const html = await readLegacyHtml(section, slug);
  if (!html) {
    return new Response("Not Found", { status: 404 });
  }
  return htmlResponse(html);
}