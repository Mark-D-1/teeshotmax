#!/usr/bin/env node
/**
 * Converts content/{web,m,portal}/*.html into App Router pages + generated React components.
 */
import { load } from "cheerio";
import { createRequire } from "module";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const HTMLtoJSX = require("htmltojsx");
const converter = new HTMLtoJSX({ createClass: false });

const root = path.resolve(fileURLToPath(import.meta.url), "..", "..");
const contentRoot = path.join(root, "content");
const genRoot = path.join(root, "generated", "content");
const appRoot = path.join(root, "app");

const THEME_BOOTSTRAP_SNIP =
  "localStorage.getItem('teeshot-theme')";

function rewriteLegacyHref(href) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:")) return href;
  if (href.startsWith("http")) return href;
  const [pathPart, hash] = href.split("#");
  const hashSuffix = hash ? `#${hash}` : "";
  let p = pathPart;
  if (/^\/(web|m|portal)\/index\.html$/.test(p)) {
    p = p.replace(/index\.html$/, "");
  } else if (/^\/(web|m|portal)\/.+\.html$/.test(p)) {
    p = p.replace(/\.html$/, "");
  }
  return p + hashSuffix;
}

function patchHtmlForJsx(html) {
  let out = html;
  out = out.replace(/\sclass\s*=\s*""/gi, "");
  out = out.replace(/\sclass\s*=\s*''/gi, "");
  out = out.replace(/\sclass=/g, " class=");
  out = out.replace(/\bfor=/g, "for=");
  out = out.replace(/href="([^"]*)"/g, (_, href) => {
    return `href="${rewriteLegacyHref(href)}"`;
  });
  out = out.replace(/xlink:href=/g, "href=");
  return out;
}

function toComponentName(section, slug) {
  const base = slug === "index" ? "home" : slug.replace(/\.html$/, "");
  const part = base
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
  const sec = section.charAt(0).toUpperCase() + section.slice(1);
  return `${sec}${part}Content`;
}

function toIdKey(section, slug) {
  const base = slug === "index" ? "home" : slug.replace(/\.html$/, "");
  return `${section}-${base}`.replace(/[^a-zA-Z0-9-]/g, "-");
}

function escapeTemplateLiteral(str) {
  return str.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

function jsxFromHtml(html) {
  const patched = patchHtmlForJsx(html);
  let jsx = converter.convert(patched);
  jsx = jsx.replace(/\bclass=/g, "className=");
  jsx = jsx.replace(/\bclassNameName=/g, "className=");
  jsx = jsx.replace(/\bfor=/g, "htmlFor=");
  jsx = jsx.replace(/\btabindex=/gi, "tabIndex=");
  jsx = jsx.replace(/\breadonly\b/gi, "readOnly");
  jsx = jsx.replace(/\bautocomplete=/gi, "autoComplete=");
  jsx = jsx.replace(/\bstroke-width=/g, "strokeWidth=");
  jsx = jsx.replace(/\bstroke-linecap=/g, "strokeLinecap=");
  jsx = jsx.replace(/\bstroke-linejoin=/g, "strokeLinejoin=");
  jsx = jsx.replace(/\bfill-rule=/g, "fillRule=");
  jsx = jsx.replace(/\bclip-rule=/g, "clipRule=");
  jsx = jsx.replace(/\bfont-family=/g, "fontFamily=");
  jsx = jsx.replace(/\bfont-weight=/g, "fontWeight=");
  jsx = jsx.replace(/\bfont-size=/g, "fontSize=");
  jsx = jsx.replace(/\bletter-spacing=/g, "letterSpacing=");
  jsx = jsx.replace(/\btext-transform=/g, "textTransform=");
  jsx = jsx.replace(/\bvector-effect=/g, "vectorEffect=");
  jsx = jsx.replace(/\bviewBox=/g, "viewBox=");
  jsx = jsx.replace(/\baria-hidden=/g, "aria-hidden=");
  jsx = jsx.replace(/\baria-label=/g, "aria-label=");
  jsx = jsx.replace(/\baria-current=/g, "aria-current=");
  jsx = jsx.replace(/\baria-expanded=/g, "aria-expanded=");
  jsx = jsx.replace(/\baria-controls=/g, "aria-controls=");
  jsx = jsx.replace(/\baria-modal=/g, "aria-modal=");
  jsx = jsx.replace(/\baria-labelledby=/g, "aria-labelledby=");
  jsx = jsx.replace(/\baria-checked=/g, "aria-checked=");
  jsx = jsx.replace(/\baria-selected=/g, "aria-selected=");
  jsx = jsx.replace(/\baria-pressed=/g, "aria-pressed=");
  jsx = jsx.replace(/\baria-live=/g, "aria-live=");
  jsx = jsx.replace(/\baria-disabled=/g, "aria-disabled=");
  jsx = jsx.replace(/\baria-haspopup=/g, "aria-haspopup=");
  jsx = postProcessJsx(jsx);
  return jsx;
}

function postProcessJsx(jsx) {
  jsx = jsx.replace(/\sclassName(?!=)/g, "");
  jsx = jsx.replace(/\salt(?=\s|\/>|>)/g, ' alt=""');
  jsx = jsx.replace(/\bfetchpriority=/g, "fetchPriority=");
  jsx = jsx.replace(/placeholder=\{(\d+)\}/g, 'placeholder="$1"');
  jsx = jsx.replace(/\benterkeyhint=/gi, "enterKeyHint=");
  jsx = jsx.replace(/\binputMode=/g, "inputMode=");
  jsx = jsx.replace(/\bautoCapitalize=/g, "autoCapitalize=");
  jsx = jsx.replace(/\bnoValidate\b/g, "noValidate");
  jsx = jsx.replace(
    /<select([^>]*)><option value="US" selected>/g,
    '<select$1 defaultValue="US"><option value="US">',
  );
  jsx = jsx.replace(/\sselected>/g, ">");
  jsx = jsx.replace(
    /(\sdata-[a-z0-9-]+)(\s*\/>|\s*>)/gi,
    (m, attr, end) => `${attr}=""${end}`,
  );
  return jsx;
}

function parsePage(htmlPath, section) {
  const raw = readFileSync(htmlPath, "utf-8");
  const $ = load(raw, { decodeEntities: false });
  const title = $("title").first().text().trim();
  const description =
    $('meta[name="description"]').attr("content")?.trim() ?? "";

  const inlineStyles = [];
  $("head style").each((_, el) => {
    const t = $(el).html() ?? "";
    if (t.trim()) inlineStyles.push(t);
  });

  const stylesheetHrefs = [];
  $("head link[rel='stylesheet']").each((_, el) => {
    const href = $(el).attr("href");
    if (href) stylesheetHrefs.push(href);
  });

  const body = $("body");
  const bodyClass = body.attr("class") ?? "";
  const sectionAttr = body.attr("data-section") ?? section;
  const pageId = body.attr("data-page") ?? "";

  const inlineScripts = [];
  const externalScripts = [];
  body.find("script").each((_, el) => {
    const src = $(el).attr("src");
    const code = $(el).html() ?? "";
    if (src) {
      externalScripts.push(src);
    } else if (code.trim()) {
      if (code.includes(THEME_BOOTSTRAP_SNIP) && code.length < 800) return;
      inlineScripts.push(code);
    }
    $(el).remove();
  });

  const bodyInner = body.html() ?? "";
  const componentName = toComponentName(
    section,
    path.basename(htmlPath),
  );
  const jsx = jsxFromHtml(bodyInner.trim());

  return {
    componentName,
    title,
    description,
    inlineStyles,
    stylesheetHrefs,
    bodyClass,
    section: sectionAttr,
    pageId,
    inlineScripts,
    externalScripts,
    jsx,
  };
}

function writePageBundle(section, slug, data) {
  const key = toIdKey(section, slug);
  const dir = path.join(genRoot, section, slug === "index" ? "home" : slug.replace(/\.html$/, ""));
  mkdirSync(dir, { recursive: true });

  // mobile headers share one React nav (Play button + menu)
  let jsx = data.jsx;
  let imports = "";
  const navSlot = /<div data-ts-mobile-nav(="")?\s*(\/>|><\/div>)/;
  if (navSlot.test(jsx)) {
    jsx = jsx.replace(navSlot, "<MobileNav />");
    imports = '\nimport { MobileNav } from "@/components/mobile/mobile-nav";';
  }

  const mobileCoaching = section === "m" && slug === "coaching.html";
  if (mobileCoaching) {
    const back = '<a className="back" href="/m/shot-result">';
    if (!jsx.includes(back)) throw new Error("Mobile coaching back link not found");
    jsx = jsx.replace(back, '<a className="back" href={shotId ? "/m/shot-result/" + encodeURIComponent(shotId) : "/m/shot-result"}>');
  }

  const contentTsx = `// @ts-nocheck
/* eslint-disable */
/* Auto-generated from content/${section}/${slug === "index" ? "index.html" : slug}. Do not edit by hand; run npm run generate. */
import React from "react";${imports}

export default function ${data.componentName}(${mobileCoaching ? "{ shotId }: { shotId?: string } = {}" : ""}) {
  return (
    <>
${jsx
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </>
  );
}
`;
  writeFileSync(path.join(dir, "content.tsx"), contentTsx);

  const stylesLit = data.inlineStyles
    .map((s) => `  \`${escapeTemplateLiteral(s)}\`,`)
    .join("\n");
  const scriptsLit = data.inlineScripts
    .map((s) => `  \`${escapeTemplateLiteral(s)}\`,`)
    .join("\n");

  const pageDataTs = `/* Auto-generated */
export const title = ${JSON.stringify(data.title)};
export const description = ${JSON.stringify(data.description)};
export const bodyClass = ${JSON.stringify(data.bodyClass)};
export const section = ${JSON.stringify(data.section)};
export const pageId = ${JSON.stringify(data.pageId)};
export const stylesheetHrefs = ${JSON.stringify(data.stylesheetHrefs)} as const;
export const externalScripts = ${JSON.stringify(data.externalScripts)} as const;
export const inlineStyles: string[] = [
${stylesLit}
];
export const inlineScripts: string[] = [
${scriptsLit}
];
`;
  writeFileSync(path.join(dir, "page-data.ts"), pageDataTs);

  const pageSlug = slug.replace(/\.html$/, "");
  const appDir =
    slug === "index"
      ? path.join(appRoot, section)
      : path.join(appRoot, section, pageSlug);
  mkdirSync(appDir, { recursive: true });

  if (pageSlug === "my-swings") {
    return { key, appDir };
  }

  const importSlug =
    slug === "index" ? "home" : slug.replace(/\.html$/, "");
  const pageTsx = `/* Auto-generated Next.js page. Run npm run generate after HTML changes. */
import type { Metadata } from "next";
import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotPageScripts } from "@/components/teeshot/TeeshotPageScripts";
import Content from "@/generated/content/${section}/${importSlug}/content";
import * as page from "@/generated/content/${section}/${importSlug}/page-data";

export const metadata: Metadata = {
  title: page.title,
  description: page.description || undefined,
};

export default function Page() {
  return (
    <>
      <TeeshotPageHead
        inlineStyles={page.inlineStyles}
        stylesheetHrefs={[...page.stylesheetHrefs]}
      />
      <TeeshotBodySetup
        className={page.bodyClass}
        section={page.section}
        page={page.pageId}
      />
      <Content />
      <TeeshotPageScripts
        pageId={page.pageId}
        inlineBlocks={page.inlineScripts}
        externalSrcs={[...page.externalScripts]}
      />
    </>
  );
}
`;
  writeFileSync(path.join(appDir, "page.tsx"), pageTsx);
  return { key, appDir };
}

function clearLegacyRoutes() {
  for (const section of ["web", "m", "portal"]) {
    const routeDir = path.join(appRoot, section, "[[...slug]]");
    rmSync(routeDir, { recursive: true, force: true });
  }
  rmSync(path.join(appRoot, "route.ts"), { force: true });
}

function processSection(section) {
  const dir = path.join(contentRoot, section);
  const files = readdirSync(dir).filter((f) => f.endsWith(".html"));
  const made = [];
  for (const file of files) {
    const slug = file === "index.html" ? "index" : file;
    const data = parsePage(path.join(dir, file), section);
    made.push(writePageBundle(section, slug, data));
  }
  return made;
}

rmSync(genRoot, { recursive: true, force: true });
clearLegacyRoutes();

const summary = [];
for (const section of ["web", "m", "portal"]) {
  summary.push(...processSection(section));
}

writeFileSync(
  path.join(root, "generated", "manifest.json"),
  JSON.stringify(
    summary.map((s) => ({ appDir: path.relative(root, s.appDir) })),
    null,
    2,
  ),
);

console.log(`Generated ${summary.length} React pages into app/ and generated/content/`);