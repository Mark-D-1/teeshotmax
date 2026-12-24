import type { Metadata } from "next";
import { LegacyCoachingPage } from "@/components/pages/legacy-coaching-page";

export const metadata: Metadata = {
  title: "AI Coaching · TeeShot.ai",
};

type Props = { params: Promise<{ shotId: string }> };

export default async function Page({ params }: Props) {
  const { shotId } = await params;
  return <LegacyCoachingPage variant="web" shotId={shotId} />;
}