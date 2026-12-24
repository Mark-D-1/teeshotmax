import type { Metadata } from "next";
import { LegacyShotResultPage } from "@/components/pages/legacy-shot-result-page";

export const metadata: Metadata = {
  title: "TeeShot.ai · Shot Result",
};

type Props = { params: Promise<{ shotId: string }> };

export default async function Page({ params }: Props) {
  const { shotId } = await params;
  return <LegacyShotResultPage variant="web" shotId={shotId} />;
}