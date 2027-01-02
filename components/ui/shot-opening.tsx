import { OpeningShotPicture } from "@/components/ui/shot-picture";

/** Desktop: the opening shot's own picture where its video will be. */
export function ShotOpening({ label }: { label: string }) {
  return (
    <div className="shot-opening" role="status" aria-label={label}>
      <OpeningShotPicture />
      <span className="shot-opening__spin" aria-hidden="true" />
    </div>
  );
}
