import { TpPlayStyles } from "@/components/tp-play/tp-play-styles";
import { MySwingsSkeleton } from "@/components/screens/my-swings-skeleton";

export default function Loading() {
  return (
    <>
      <TpPlayStyles />
      <MySwingsSkeleton variant="web" />
    </>
  );
}