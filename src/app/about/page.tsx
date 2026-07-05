import type { Metadata } from "next";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About OpenLedger — a straightforward tool for keeping track of your money, without the noise.",
};

export default function AboutPage() {
  return (
    <>
      <PublicHeader />
      <main
        style={{
          width: "100%",
          maxWidth: 720,
          margin: "0 auto",
          padding: "clamp(48px, 8vh, 80px) var(--space-lg)",
        }}
        className="narrow"
      >
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: 24,
          }}
        >
          About OpenLedger
        </h1>

        <section style={{ marginBottom: 40 }}>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 16,
            }}
          >
            OpenLedger is a straightforward tool for keeping track of your money. It helps you
            record what you earn and spend, review your transactions, and understand your
            financial habits — without the noise, notifications, or upsells.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 16,
            }}
          >
            Think of it as a simple notebook for your finances. You write down each transaction,
            organise it by account and category, and come back later to see the full picture.
            There are no graphs fighting for your attention, no &ldquo;you could save more&rdquo;
            nudges, and no charts trying to sell you something.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            Just a clear, calm record of where your money went.
          </p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 12,
            }}
          >
            What you can do
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 8,
            }}
          >
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Record transactions
            </strong>{" "}
            — Add income and expenses manually or import them from a CSV file. Each entry
            goes into an account and a category so you can find it later.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 8,
            }}
          >
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Organise by account
            </strong>{" "}
            — Set up accounts for your checking, credit card, savings, loans, crypto, or
            anything else. See balances at a glance and keep everything separate.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 8,
            }}
          >
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Review your spending
            </strong>{" "}
            — See a monthly report of income vs. expenses, explore category breakdowns, and
            compare months side by side. The numbers are always yours to interpret.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: 8,
            }}
          >
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Set budgets and goals
            </strong>{" "}
            — Create spending plans for categories you care about and track progress.
            Set savings milestones and contribute to them over time.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Search and find
            </strong>{" "}
            — Search across all your transactions, filter by date range or account, and
            save frequent searches. Your history is always a few keystrokes away.
          </p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 12,
            }}
          >
            Your data stays yours
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            You can use OpenLedger without creating an account. In guest mode, everything you
            enter stays on your own device — it never touches the internet. If you later decide
            to sign in with Google, you can optionally save a backup to the cloud. Every backup
            and every deletion is something you trigger yourself. Nothing happens automatically.
            No data is collected. No analytics run in the background.
          </p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 12,
            }}
          >
            Free and open-source
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-secondary)",
            }}
          >
            OpenLedger is free software — you can use it, read the code, modify it, and share
            it. It is released under the{" "}
            <a
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)" }}
            >
              AGPL-3.0 license
            </a>
            . The source code is published on{" "}
            <a
              href="https://github.com/sparshsam/openledger"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)" }}
            >
              GitHub
            </a>
            .
          </p>
        </section>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <Link href="/account" className="pill-btn-primary">
            Get started
          </Link>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
