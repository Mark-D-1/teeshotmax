import { Icons } from "@/components/icons";
import { AppShell } from "@/components/layout/AppShell";

export default function AccountPage() {
  return (
    <AppShell>
      <div className="ph">
        <h1>Log in to play</h1>
        <p>New here? Same steps. We set you up after the code.</p>
      </div>
      <div className="px">
        <div className="small muted" style={{ fontWeight: 600 }}>
          Step 1 of 4 · Mobile number
        </div>
        <div className="flex gap2 mt2" style={{ gap: 6 }}>
          <i style={{ height: 4, flex: 1, borderRadius: 2, background: "var(--brand-hi)" }} />
          <i style={{ height: 4, flex: 1, borderRadius: 2, background: "var(--line-strong)" }} />
          <i style={{ height: 4, flex: 1, borderRadius: 2, background: "var(--line-strong)" }} />
          <i style={{ height: 4, flex: 1, borderRadius: 2, background: "var(--line-strong)" }} />
        </div>
      </div>
      <div className="px mt6">
        <label className="field" style={{ marginTop: 0 }}>
          <span>Mobile number</span>
          <div className="input">
            <span
              style={{
                color: "var(--text)",
                fontWeight: 700,
                display: "flex",
                gap: 6,
                alignItems: "center",
                paddingRight: 10,
                borderRight: "1px solid var(--line-strong)",
              }}
            >
              US +1 <Icons.chevronDown />
            </span>
            <span>(555) 000-0000</span>
          </div>
        </label>
        <p className="help" style={{ justifyContent: "flex-start", gap: 6 }}>
          <Icons.lock /> We text you a 4-digit code. No password needed.
        </p>
        <button className="btn btn-cta mt6" type="button">
          Send code
        </button>
        <p className="small faint mt4" style={{ textAlign: "center" }}>
          Next: code → name → face check
        </p>
      </div>
    </AppShell>
  );
}
