import Link from "next/link";

export function PublicFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "48px var(--space-lg) 40px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 32,
        }}
      >
        <div style={{ maxWidth: 280 }}>
          <Link
            href="/"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none", marginBottom: 8 }}
            aria-label="OpenLedger home"
          >
            <img
              src="/icons/ledger-icon-header.png"
              alt=""
              style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0 }}
            />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  opacity: 0.5,
                }}
              >
                OPEN
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  marginTop: -2,
                  color: "var(--text-primary)",
                }}
              >
                Ledger
              </span>
            </div>
          </Link>
          <span style={{ fontSize: 13, color: "var(--text-tertiary)", lineHeight: 1.5, display: "block" }}>
            A private, editorial personal finance ledger. Know where your money went.
          </span>
        </div>

        <div style={{ display: "flex", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href="/terms">Terms</FooterLink>
            <FooterLink href="/support">Support</FooterLink>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingTop: 24,
          marginTop: 32,
          borderTop: "1px solid var(--border)",
        }}
      >
        <a
          href="https://kovina.org"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="KOVINA — Personal software. Forged to last."
          style={{
            fontWeight: 700,
            fontSize: 13,
            letterSpacing: "0.1em",
            color: "var(--text-primary)",
            textDecoration: "none",
            fontFamily: "Inter, 'Arial Black', Arial, sans-serif",
          }}
        >
          KOVINA
        </a>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        fontSize: 13,
        color: "var(--text-secondary)",
        textDecoration: "none",
        transition: "color 0.15s",
      }}
    >
      {children}
    </Link>
  );
}
