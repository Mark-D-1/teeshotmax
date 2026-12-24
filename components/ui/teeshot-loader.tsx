type Props = {
  label?: string;
};

export function TeeshotLoader({ label = "Loading…" }: Props) {
  return (
    <div className="teeshot-loader" role="status" aria-live="polite">
      <span className="teeshot-loader__ring" aria-hidden="true" />
      <span className="teeshot-loader__label">{label}</span>
    </div>
  );
}