import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotPageScripts } from "@/components/teeshot/TeeshotPageScripts";
import { mobileShotBootstrap } from "@/lib/mobile-shot-loader";
import { shotPictureBootstrap } from "@/lib/shot-picture";
import type { Section } from "@/lib/section-paths";
import WebContent from "@/generated/content/web/coaching/content";
import * as webPage from "@/generated/content/web/coaching/page-data";
import MContent from "@/generated/content/m/coaching/content";
import * as mPage from "@/generated/content/m/coaching/page-data";

export function LegacyCoachingPage({
  variant,
  shotId,
}: {
  variant: Section;
  shotId: string;
}) {
  const page = variant === "m" ? mPage : webPage;
  const Content = variant === "m" ? MContent : WebContent;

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
      <script dangerouslySetInnerHTML={{ __html: shotPictureBootstrap(shotId) }} />
      <script
        id="teeshot-early-shot"
        dangerouslySetInnerHTML={{ __html: mobileShotBootstrap(shotId, { cinematic: false }) }}
      />
      {variant === "m" ? <MContent shotId={shotId} /> : <WebContent />}
      <TeeshotPageScripts
        pageId={page.pageId}
        inlineBlocks={page.inlineScripts}
        externalSrcs={[...page.externalScripts]}
      />
    </>
  );
}