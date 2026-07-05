import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "OpenLedger terms of service — free, open-source personal finance software. Your data stays yours.",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <p className="legal-updated">Last updated: July 4, 2026</p>

      <section>
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using OpenLedger (&ldquo;the Application&rdquo;), you agree
          to be bound by these Terms of Service. If you do not agree to all of these
          terms, do not access or use the Application.
        </p>
      </section>

      <section>
        <h2>Description of Service</h2>
        <p>
          OpenLedger is a personal finance ledger that runs in your browser. It allows
          you to record transactions, organise accounts, set budgets and goals, and
          review your financial records. The Application is provided as free,
          open-source software and may be self-hosted independently.
        </p>
      </section>

      <section>
        <h2>License</h2>
        <p>
          OpenLedger is free, open-source software released under the{" "}
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">
            GNU Affero General Public License v3.0 (AGPL-3.0)
          </a>
          . You may use, modify, copy, and distribute the software in accordance with
          the terms of that license. The full source code is available on{" "}
          <a href="https://github.com/sparshsam/openledger" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </section>

      <section>
        <h2>No Financial Advice</h2>
        <p>
          OpenLedger is a tool for recording and organising financial records. It does
          not provide financial, investment, legal, accounting, or tax advice of any
          kind. Nothing in the Application constitutes a recommendation or solicitation
          to buy, sell, or hold any financial instrument. You are solely responsible
          for your financial decisions and should consult qualified professionals for
          personalised advice.
        </p>
      </section>

      <section>
        <h2>Disclaimer of Warranties</h2>
        <p>
          The Application is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          without any warranty of any kind, express or implied, including but not limited
          to the warranties of merchantability, fitness for a particular purpose, and
          non-infringement. The developer makes no representation or warranty that:
        </p>
        <ul>
          <li>The Application will meet your specific requirements.</li>
          <li>The Application will be uninterrupted, timely, secure, or error-free.</li>
          <li>Any errors in the software will be corrected.</li>
        </ul>
        <p>
          No advice or information obtained from the Application shall create any
          warranty not expressly stated in these terms.
        </p>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, in no event shall the
          developer be liable for any indirect, incidental, special, consequential, or
          punitive damages, including but not limited to loss of profits, data, use,
          goodwill, or other intangible losses, arising out of or in connection with
          your use of the Application. This limitation applies whether the alleged
          liability is based on contract, tort, negligence, strict liability, or any
          other legal theory, even if the developer has been advised of the possibility
          of such damages.
        </p>
      </section>

      <section>
        <h2>Data Responsibility</h2>
        <p>
          You are solely responsible for maintaining copies of your data. The Application
          provides JSON export and optional cloud backup as convenience features, but
          these are not guarantees against data loss. The developer is not responsible for:
        </p>
        <ul>
          <li>Data loss resulting from clearing browser storage.</li>
          <li>Failed backups, overwrites, or corruption of backup files.</li>
          <li>Loss of access due to forgotten credentials or unavailable services.</li>
          <li>Any data loss arising from user error, hardware failure, or software bugs.</li>
        </ul>
      </section>

      <section>
        <h2>Service Availability</h2>
        <p>
          The hosted version of OpenLedger at{" "}
          <a href="https://ledger.kovina.org" target="_blank" rel="noopener noreferrer">
            ledger.kovina.org
          </a>{" "}
          is provided on a best-effort basis. We do not guarantee uninterrupted
          availability. The Application may be unavailable for maintenance, updates, or
          due to unforeseen issues with hosting infrastructure. Because the software
          is open-source, you may self-host it independently at any time.
        </p>
      </section>

      <section>
        <h2>User Responsibilities</h2>
        <p>You agree to:</p>
        <ul>
          <li>Use the Application only for lawful purposes.</li>
          <li>Not use the Application to store or transmit unlawful, harmful, or fraudulent information.</li>
          <li>Not attempt to disrupt, compromise, or reverse-engineer the hosted service.</li>
          <li>Comply with all applicable local, national, and international laws.</li>
        </ul>
      </section>

      <section>
        <h2>Third-Party Services</h2>
        <p>
          The optional cloud backup feature relies on Supabase, a third-party platform.
          If you choose to use cloud backup, your data is subject to{" "}
          <a href="https://supabase.com/terms" target="_blank" rel="noopener noreferrer">
            Supabase&apos;s Terms of Service
          </a>
          . The Application is hosted on Vercel, subject to{" "}
          <a href="https://vercel.com/legal/terms" target="_blank" rel="noopener noreferrer">
            Vercel&apos;s Terms of Service
          </a>
          . We are not responsible for the operation, security, or availability of
          these third-party services.
        </p>
      </section>

      <section>
        <h2>Governing Law</h2>
        <p>
          These terms shall be governed by and construed in accordance with the laws of
          the Province of Ontario and the federal laws of Canada applicable therein,
          without regard to its conflict of law provisions. Any disputes arising out of
          these terms shall be resolved in the courts of Toronto, Ontario.
        </p>
      </section>

      <section>
        <h2>Changes to These Terms</h2>
        <p>
          We reserve the right to update these terms at any time. Changes will be
          effective immediately upon posting the revised terms. Continued use of the
          Application after changes constitutes acceptance of the new terms. Material
          changes will be communicated through the Application. We encourage you to
          review these terms periodically.
        </p>
      </section>

      <section>
        <h2>Severability</h2>
        <p>
          If any provision of these terms is found to be unenforceable or invalid under
          applicable law, the remaining provisions shall continue in full force and
          effect.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          For questions about these terms, please contact:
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
