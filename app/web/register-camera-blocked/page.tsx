/* Auto-generated Next.js page. Run npm run generate after HTML changes. */
import type { Metadata } from "next";
import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotPageScripts } from "@/components/teeshot/TeeshotPageScripts";
import Content from "@/generated/content/web/register-camera-blocked/content";
import * as page from "@/generated/content/web/register-camera-blocked/page-data";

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
