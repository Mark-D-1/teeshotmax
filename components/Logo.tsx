export function Logo({ height = 20 }: { height?: number }) {
  return (
    <>
      <img
        className="logo logo-light"
        src="/assets/logo-ink.png"
        alt="TeeShot.ai"
        style={{ height }}
      />
      <img
        className="logo logo-dark"
        src="/assets/logo.png"
        alt=""
        aria-hidden
        style={{ height }}
      />
    </>
  );
}
