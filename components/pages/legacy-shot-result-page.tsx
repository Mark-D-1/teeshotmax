import { InlineScript } from "@/components/teeshot/InlineScript";
import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotPageScripts } from "@/components/teeshot/TeeshotPageScripts";
import { ShotResultHydrator } from "@/components/screens/shot-result-hydrator";
import { CF_DOMAIN } from "@/lib/shotsUi";
import { mobileShotBootstrap } from "@/lib/mobile-shot-loader";
import { shotPictureBootstrap } from "@/lib/shot-picture";
import { ShotResultShareVideo } from "@/components/screens/shot-result-share-video";
import type { Section } from "@/lib/section-paths";
import WebContent from "@/generated/content/web/shot-result/content";
import * as webPage from "@/generated/content/web/shot-result/page-data";
import MContent from "@/generated/content/m/shot-result/content";
import * as mPage from "@/generated/content/m/shot-result/page-data";

type Props = {
  variant: Section;
  shotId: string;
};

export function LegacyShotResultPage({ variant, shotId }: Props) {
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
      <InlineScript id="teeshot-early-picture" code={shotPictureBootstrap(shotId)} />
      {variant === "m" && (
        <>
          <link rel="preconnect" href={"https://" + CF_DOMAIN} />
          <link rel="dns-prefetch" href={"https://" + CF_DOMAIN} />
          <InlineScript id="teeshot-early-shot" code={mobileShotBootstrap(shotId)} />
        </>
      )}
      <Content />
      <ShotResultShareVideo variant={variant} shotId={shotId} />
      <ShotResultHydrator variant={variant} shotId={shotId} />
      <TeeshotPageScripts
        pageId={page.pageId}
        inlineBlocks={page.inlineScripts}
        externalSrcs={[...page.externalScripts]}
      />
    </>
  );
}