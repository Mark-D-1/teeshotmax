import type { Metadata } from "next";
import { MySwingsScreen } from "@/components/screens/my-swings-screen";
import { InlineScript } from "@/components/teeshot/InlineScript";
import { EARLY_SWINGS_SCRIPT } from "@/lib/early-swings";
import { TpPlayStyles } from "@/components/tp-play/tp-play-styles";

export const metadata: Metadata = {
  title: "My Swings · TeeShot.ai",
  description: "Your swings, wins, and AI coaching.",
};

export default function Page() {
  return (
    <>
      <TpPlayStyles />
      <InlineScript id="teeshot-early-swings" code={EARLY_SWINGS_SCRIPT} />
      <MySwingsScreen variant="web" />
    </>
  );
}