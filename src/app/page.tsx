import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import Link from "next/link";

export default function LandingPage() {
  return (
    <>
      <PublicHeader />
      <main
        style={{
          width: "100%",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 var(--space-lg)",
        }}
      >
        <section
          style={{
            paddingTop: "clamp(64px, 12vh, 120px)",
            paddingBottom: "clamp(48px, 8vh, 80px)",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(36px, 6vw, 64px)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 640,
              margin: 0,
              color: "var(--text-primary)",
            }}
          >
            Know where your money went.
          </h1>
          <p
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              lineHeight: 1.6,
              color: "var(--text-secondary)",
              maxWidth: 520,
              marginTop: 24,
              marginBottom: 0,
            }}
          >
            OpenLedger is a personal ledger — not budgeting software, not
            accounting software. A private, calm place to record and review your
            financial life.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
            <Link href="/account" className="pill-btn-primary">
              Get started
            </Link>
            <Link href="/about" className="pill-btn-secondary">
              Learn more
            </Link>
          </div>
        </section>

        <section
          style={{
            paddingTop: "clamp(48px, 6vh, 72px)",
            paddingBottom: "clamp(48px, 6vh, 72px)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <PrincipleBlock
              number="01"
              title="A ledger, not a dashboard"
              text="OpenLedger is a place to record transactions, track accounts, and review your financial story. No charts, no forecasts, no gamification. Just a clear, calm record."
            />
            <PrincipleBlock
              number="02"
              title="Privacy by design"
              text="Your data lives on your device. In guest mode, nothing leaves your browser. Sign in with Google to enable optional cloud backup — you control every upload and deletion."
            />
            <PrincipleBlock
              number="03"
              title="Local-first, cloud optional"
              text="Start instantly without an account. All features work offline. If you want cloud backup or multi-device access later, a Google account adds those capabilities."
            />
          </div>
        </section>

        <section
          style={{
            paddingTop: "clamp(48px, 6vh, 72px)",
            paddingBottom: "clamp(64px, 8vh, 96px)",
            borderTop: "1px solid var(--border)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: 480,
              margin: "0 auto",
              color: "var(--text-primary)",
            }}
          >
            Your financial life, on your terms.
          </h2>
          <div style={{ marginTop: 24 }}>
            <Link href="/account" className="pill-btn-primary">
              Get started
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}

function PrincipleBlock({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  const icon = PRINCIPLE_ICONS[number as keyof typeof PRINCIPLE_ICONS];

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <svg
        width={44}
        height={44}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          flexShrink: 0,
          color: "var(--accent)",
          marginTop: 2,
        }}
        aria-hidden="true"
      >
        {icon}
      </svg>
      <div>
        <h3
          style={{
            fontSize: 20,
            fontWeight: 700,
            margin: "0 0 8px",
            color: "var(--text-primary)",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.6,
            color: "var(--text-secondary)",
            maxWidth: 520,
            margin: 0,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

// ── Editorial SVG Icons ─────────────────────────────────────────────────
// Each icon is a 44×44 viewBox with 1.5px stroke, round caps/joins.
// Uses currentColor so it adapts to light/dark theme automatically.

const PRINCIPLE_ICONS = {
  "01": (
    <>
      {/* Ledger / Book — open journal with spine and ruled lines */}
      <rect x={5} y={6} width={24} height={32} rx={2} stroke="currentColor" strokeWidth={1.5} />
      <line x1={17} y1={6} x2={17} y2={38} stroke="currentColor" strokeWidth={1.5} />
      <line x1={9} y1={13} x2={14} y2={13} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={9} y1={18} x2={14} y2={18} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={20} y1={13} x2={25} y2={13} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={20} y1={18} x2={25} y2={18} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      {/* Quill / pen accent */}
      <path d="M33 8 L37 5 L39 7 L36 11 Z" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M37 5 L40 8 L39 7" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </>
  ),
  "02": (
    <>
      {/* Shield — privacy guard with subtle lock detail */}
      <path
        d="M22 4 L38 12 V24 C38 32 30 38 22 40 C14 38 6 32 6 24 V12 Z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* Lock body */}
      <rect x={17} y={21} width={10} height={8} rx={1.5} stroke="currentColor" strokeWidth={1.5} />
      {/* Shackle */}
      <path
        d="M17 21 V16 C17 13.2 19.2 11 22 11 C24.8 11 27 13.2 27 16 V21"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      {/* Keyhole */}
      <circle cx={22} cy={25} r={1.5} fill="currentColor" />
      <line x1={22} y1={26.5} x2={22} y2={28} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </>
  ),
  "03": (
    <>
      {/* Device — local-first, monitor with subtle cloud nod */}
      <rect x={7} y={8} width={26} height={20} rx={3} stroke="currentColor" strokeWidth={1.5} />
      {/* Stand */}
      <line x1={20} y1={28} x2={20} y2={34} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={14} y1={34} x2={26} y2={34} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      {/* Screen content — minimal bars */}
      <line x1={11} y1={15} x2={17} y2={15} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <line x1={11} y1={20} x2={15} y2={20} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      {/* Offline dot indicator */}
      <circle cx={26} cy={15} r={4} stroke="currentColor" strokeWidth={1.5} />
      <line x1={24.2} y1={15} x2={27.8} y2={15} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </>
  ),
};
