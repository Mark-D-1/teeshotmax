import { TeeshotLoader } from "@/components/ui/teeshot-loader";

export default function Loading() {
  return (
    <div className="wrap" style={{ padding: 24 }}>
      <TeeshotLoader label="Loading AI coaching…" />
    </div>
  );
}