import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "OpenLedger privacy policy — we do not collect, sell, or share your personal financial data. Your data stays yours.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p className="legal-updated">Last updated: July 4, 2026</p>

      <section>
        <h2>Our Commitment to Privacy</h2>
        <p>
          OpenLedger is designed so that your financial data remains yours — always. We
          do not collect, sell, rent, or share your personal information or financial
          records. This policy explains what information is handled, how, and what
          choices you have.
        </p>
      </section>

      <section>
        <h2>Data Controller</h2>
        <p>
          OpenLedger is developed and maintained by Sparsh Sam. As the data controller
          for any personal information processed through the optional cloud backup
          feature, your data is handled in accordance with applicable privacy laws,
          including the General Data Protection Regulation (GDPR) and the California
          Consumer Privacy Act (CCPA) where they apply.
        </p>
      </section>

      <section>
        <h2>Local-First Operation</h2>
        <p>
          In its default guest mode, OpenLedger stores all data — accounts,
          transactions, budgets, goals, categories, and settings — exclusively in your
          browser&apos;s <code>localStorage</code>. No data is transmitted to any server.
          You can export a complete JSON backup at any time from Settings.
        </p>
      </section>

      <section>
        <h2>Optional Cloud Backup</h2>
        <p>
          If you sign in with Google OAuth, you may optionally back up your ledger to
          Supabase, a SOC 2-compliant hosted PostgreSQL database. Key details:
        </p>
        <ul>
          <li>
            <strong>Manual only.</strong> Backups and restores are triggered by you.
            Nothing is uploaded automatically.
          </li>
          <li>
            <strong>What is stored.</strong> Only the data you explicitly upload: your
            accounts, transactions, budgets, goals, and settings.
          </li>
          <li>
            <strong>You retain control.</strong> Cloud backups can be deleted at any
            time from the Cloud Backup panel in Settings.
          </li>
          <li>
            <strong>Authentication data.</strong> When you sign in, Supabase Auth
            processes your Google account email and avatar URL. No financial data is
            involved in authentication.
          </li>
        </ul>
      </section>

      <section>
        <h2>Information We Collect</h2>
        <p>
          <strong>None.</strong> OpenLedger does not include analytics, telemetry,
          tracking pixels, heatmaps, session recording, or crash reporting. The
          application makes network requests only in these specific circumstances:
        </p>
        <ul>
          <li>
            <strong>Service worker caching</strong> — standard PWA assets are cached
            for offline functionality.
          </li>
          <li>
            <strong>Supabase Auth</strong> — if you sign in, authentication
            requests are sent to the Supabase Auth API.
          </li>
          <li>
            <strong>Cloud Backup</strong> — if you manually trigger a backup or
            restore, data is transferred to or from Supabase.
          </li>
        </ul>
      </section>

      <section>
        <h2>Legal Basis for Processing (GDPR)</h2>
        <p>
          For users in the European Economic Area, the legal basis for processing
          personal data through the optional cloud backup feature is your consent.
          You give consent by choosing to sign in and manually initiating a backup.
          You may withdraw consent at any time by deleting your cloud backup and
          ceasing use of the feature.
        </p>
      </section>

      <section>
        <h2>Data Retention</h2>
        <ul>
          <li>
            <strong>Guest mode data</strong> persists in your browser until you clear
            your site data or use the &ldquo;Clear local data&rdquo; option in
            Settings. No server-side copy exists.
          </li>
          <li>
            <strong>Cloud backup data</strong> is retained until you delete it via the
            Cloud Backup panel. You may also request deletion by emailing{" "}
            <a href="mailto:sparshsam@gmail.com">sparshsam@gmail.com</a>; we will
            confirm and process the request within 30 days.
          </li>
        </ul>
      </section>

      <section>
        <h2>Third-Party Services</h2>
        <p>
          OpenLedger is deployed on Vercel. Vercel processes standard HTTP request
          metadata (IP address, user agent, request path, timestamp) as part of their
          hosting service. We do not access, store, or analyse these logs. See{" "}
          <a href="https://vercel.com/legal/privacy" target="_blank" rel="noopener noreferrer">
            Vercel&apos;s Privacy Policy
          </a>{" "}
          for details.
        </p>
        <p>
          Supabase provides the optional cloud backup infrastructure. If you choose to
          use cloud backup, your data is stored on Supabase&apos;s SOC 2-compliant
          infrastructure in the United States. See{" "}
          <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">
            Supabase&apos;s Privacy Policy
          </a>{" "}
          for details.
        </p>
        <p>
          Google OAuth is used solely for authentication. No financial data is shared
          with Google through this integration. See{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&apos;s Privacy Policy
          </a>{" "}
          for details.
        </p>
      </section>

      <section>
        <h2>International Data Transfers</h2>
        <p>
          If you use the optional cloud backup feature, your data may be stored and
          processed in the United States. For users in the European Economic Area or
          the United Kingdom, we rely on Standard Contractual Clauses or equivalent
          safeguards to ensure an adequate level of data protection.
        </p>
      </section>

      <section>
        <h2>Your Rights</h2>
        <p>
          Depending on your jurisdiction, you may have the following rights regarding
          your personal data:
        </p>
        <ul>
          <li><strong>Right to access</strong> — request a copy of the data we hold.</li>
          <li><strong>Right to rectification</strong> — correct inaccurate data.</li>
          <li><strong>Right to erasure</strong> — request deletion of your data.</li>
          <li>
            <strong>Right to restrict processing</strong> — limit how we use your data.
          </li>
          <li>
            <strong>Right to data portability</strong> — receive your data in a
            structured, machine-readable format.
          </li>
          <li>
            <strong>Right to object</strong> — object to processing of your data.
          </li>
        </ul>
        <p>
          To exercise these rights, email{" "}
          <a href="mailto:sparshsam@gmail.com">sparshsam@gmail.com</a>. We will
          respond within 30 days. You also have the right to lodge a complaint with
          your local data protection authority.
        </p>
      </section>

      <section>
        <h2>Data Export</h2>
        <p>
          You can export your complete ledger as a JSON file at any time from Settings
          &rarr; Local data &rarr; Export JSON. The export includes all accounts,
          transactions, budgets, goals, categories, and import metadata. No additional
          requests are necessary — your data never leaves your device during export.
        </p>
      </section>

      <section>
        <h2>Changes to This Policy</h2>
        <p>
          If this policy is updated materially, the &ldquo;Last updated&rdquo; date
          will be revised. Material changes will be communicated through the
          application. We will never reduce your privacy rights under this policy
          without your explicit consent.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For privacy questions, data deletion requests, or to exercise any of your
          data rights, contact:
        </p>
        <p>
          Sparsh Sam<br />
          Email:{" "}
          <a href="mailto:sparshsam@gmail.com">sparshsam@gmail.com</a>
          <br />
          GitHub:{" "}
          <a href="https://github.com/sparshsam" target="_blank" rel="noopener noreferrer">
            github.com/sparshsam
          </a>
        </p>
      </section>
    </LegalLayout>
  );
}
