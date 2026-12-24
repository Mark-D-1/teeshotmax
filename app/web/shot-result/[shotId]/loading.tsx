import { TeeshotBodySetup } from "@/components/teeshot/TeeshotBodySetup";
import { TeeshotPageHead } from "@/components/teeshot/TeeshotPageHead";
import { TeeshotLoader } from "@/components/ui/teeshot-loader";
import * as page from "@/generated/content/web/shot-result/page-data";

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
      <main className="sr" style={{ minHeight: "50vh", display: "grid", placeItems: "center" }}>
        <TeeshotLoader label="Loading your shot…" />
      </main>
    </>
  );
}