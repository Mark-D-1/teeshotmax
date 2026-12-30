import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import * as page from "@/generated/content/web/coaching/page-data";

export default function Loading() {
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
      <div className="teeshot-page-loading" style={{ position: "fixed" }}>
        <TeeshotLoader label="Loading AI coaching…" />
      </div>
    </>
  );
}