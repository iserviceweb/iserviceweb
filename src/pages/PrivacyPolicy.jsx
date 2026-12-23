import { Link } from "react-router-dom";

const EFFECTIVE_DATE = new Date("2026-12-12").toLocaleDateString("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "UTC",
});
const VERSION = "1.05";

const LINK_CLASS =
  "text-[#8A1DFF] dark:text-[#b388ff] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:decoration-[#6A1FCC]";

const DT_CLASS = "text-sm font-medium leading-6 text-gray-900 dark:text-[#f4f4f6]";
const DD_CLASS =
  "mt-1 text-sm leading-6 text-gray-700 dark:text-[#d4d4de] sm:col-span-2 sm:mt-0 montserrat-font";
const ROW_CLASS = "py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0";

function PrivacyPolicy() {
  return (
    <div className="bg-[#FBFCFD] dark:bg-[#121216]">
      <div className="relative isolate mx-auto max-w-2xl px-6 pt-32 pb-16 sm:pt-40 sm:pb-20 lg:px-8 lg:pt-40 lg:pb-28">
        <div className="pb-12 sm:pb-16">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] max-sm:text-[1.72rem] leading-normal tracking-tighter font-normal text-gray-900 dark:text-[#f4f4f6]">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            Your privacy is important to us. This Privacy Policy outlines how
            iServiceWeb collects, uses, shares, and protects your information.
          </p>
        </div>

        <div className="border-t border-gray-100 dark:border-[#2b2b38]">
          <dl className="divide-y divide-gray-100 dark:divide-[#2b2b38]">
            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Applicability</dt>
              <dd className={DD_CLASS}>
                <p>
                  This Privacy Policy applies to visitors and clients from the
                  United States, the European Union (EU), the United Kingdom
                  (UK), Switzerland, Iceland, Liechtenstein, Norway, Canada, and
                  other jurisdictions who visit{" "}
                  <a className={LINK_CLASS} href="https://iserviceweb.io">
                    https://iserviceweb.io
                  </a>{" "}
                  or use our services.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Information We Collect</dt>
              <dd className={DD_CLASS}>
                <p>
                  We do not allow users under the age of 13 to use our website
                  or services. Users aged 13–17 may only provide personal
                  information and request services with the involvement and
                  consent of a parent or legal guardian.
                </p>
                <p className="mt-4">
                  When you submit a service inquiry or request through our{" "}
                  <Link to="/connect" className={LINK_CLASS}>
                    contact form
                  </Link>{" "}
                  or book a consultation, we collect the information you
                  provide, including:
                </p>
                <ul className="list-disc ml-6 mt-2 space-y-1">
                  <li>First and last name</li>
                  <li>Email address</li>
                  <li>Phone number and country selection</li>
                  <li>Selected service and project or support details</li>
                </ul>
                <p className="mt-4">
                  Payment and subscription billing information is processed
                  securely through Stripe. iServiceWeb does not store or have
                  direct access to full credit or debit card numbers. We do not
                  intentionally collect sensitive personal information.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>
                User-Generated Content &amp; Account Creation
              </dt>
              <dd className={DD_CLASS}>
                <p>
                  Users cannot create accounts or upload public content on our
                  website. For service delivery, clients may provide
                  credentials or authorize access to their CMS or other
                  third-party tools. This access is used only for work the
                  client authorizes and only by the trusted iServiceWeb
                  representative the client has approved. We do not retain
                  client-provided passwords or credentials after the work
                  requiring access is complete.
                </p>
                <p className="mt-4">
                  Customer billing profiles, subscriptions, and payment methods
                  are managed directly through Stripe, and any information you
                  provide during a transaction is used solely for processing
                  payments, managing your subscription, and delivering our
                  services.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>How We Use Your Information</dt>
              <dd className={DD_CLASS}>
                <p>
                  We collect and use personal information solely to provide our
                  services, respond to inquiries, schedule consultations, send
                  confirmation emails, manage subscriptions, process payments
                  through Stripe, issue invoices, and fulfill contractual
                  obligations.
                </p>
                <p className="mt-4">
                  We do not sell or rent personal information to third parties
                  and do not use personal data for unrelated purposes. Data is
                  retained only as long as necessary to provide services, comply
                  with legal obligations, or resolve disputes.
                </p>
                <p className="mt-4">
                  Access to personal data is limited to authorized personnel and
                  the service providers necessary to operate our website and
                  deliver our services.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Cookies &amp; Tracking Technologies</dt>
              <dd className={DD_CLASS}>
                <p>
                  We use cookies and similar technologies to operate our website
                  and, with your consent, to measure performance and provide
                  live support.
                </p>
                <p className="mt-4">
                  <strong>Essential Cookies:</strong> Necessary for core website
                  functionality and for remembering your cookie consent choice (
                  <code>userAcceptedCookies</code> or{" "}
                  <code>userDeclinedCookies</code>, which expire after 1 hour).
                </p>
                <p className="mt-4">
                  <strong>Analytics Cookies (Google Analytics):</strong> Loaded
                  only if you click <strong>Accept</strong> on our cookie
                  notice. Google Analytics collects usage metrics such as page
                  views, time on site, and general navigation patterns to help
                  us improve website performance. Personal details submitted for
                  service requests or payments are not tracked through
                  analytics.
                </p>
                <p className="mt-4">
                  <strong>Live Support Widget (Tidio):</strong> Loaded only if
                  you click <strong>Accept</strong> on our cookie notice and
                  interact with the page, enabling real-time customer support
                  chat.
                </p>
                <p className="mt-4">
                  We do not allow third-party advertising networks or display
                  third-party ads on our website. You may opt out of
                  non-essential cookies and analytics by clicking{" "}
                  <strong>Decline</strong> (or closing the cookie notice) when
                  it appears, or by clearing and managing cookies through your
                  browser settings at any time.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Third-Party Service Providers</dt>
              <dd className={DD_CLASS}>
                <p>
                  We use third-party service providers to operate our website
                  and services. Stripe processes payments and billing; Firebase
                  stores contact-form inquiries; EmailJS sends confirmation
                  emails; Calendly provides appointment scheduling; and Google
                  Analytics and Tidio provide analytics and live chat when you
                  accept cookies. We do not sell personal information and may
                  disclose it when required by law.
                </p>
                <p className="mt-4">
                  If you use the iServiceWeb AI assistant, your question and
                  limited chat context are sent to Google Gemini to generate an
                  answer. We do not store chat messages in Firebase. A random
                  browser identifier is stored in local storage, and its hash
                  and daily usage counts are stored in Firebase to enforce the
                  assistant&apos;s limits. Please do not include sensitive or
                  confidential information in chat messages.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>
                Marketing &amp; Promotional Communications
              </dt>
              <dd className={DD_CLASS}>
                <p>
                  We will only send marketing and promotional communications to
                  users who have provided their consent. You may opt out of
                  promotional emails at any time by contacting us or using the
                  unsubscribe instructions included in those communications.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Online Payments</dt>
              <dd className={DD_CLASS}>
                <p>
                  We accept online payments securely through our third-party
                  payment processor, Stripe. Payment card details are handled
                  directly by Stripe and are never stored by iServiceWeb.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Security Measures</dt>
              <dd className={DD_CLASS}>
                <p>
                  We implement appropriate technical and organizational security
                  measures—including encrypted HTTPS transport and restricted
                  access controls—to protect your personal information against
                  unauthorized access, disclosure, alteration, or destruction.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Data Breach Notification</dt>
              <dd className={DD_CLASS}>
                <p>
                  In the event of a data breach affecting your personal
                  information, we will notify the appropriate supervisory
                  authorities within 72 hours where required by applicable law,
                  and inform affected users promptly with guidance on steps they
                  can take to protect their information.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Data Protection Officer</dt>
              <dd className={DD_CLASS}>
                <p>
                  We do not currently have a dedicated Data Protection Officer
                  (DPO). As the company grows, one may be appointed as required
                  by applicable privacy laws. In the meantime, all privacy
                  inquiries are handled directly via{" "}
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>
                  .
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>User Rights</dt>
              <dd className={DD_CLASS}>
                <p>
                  Depending on your jurisdiction, you may have the right to
                  request access to, correction of, deletion of, or restriction
                  on the processing of your personal information, as well as to
                  withdraw consent where applicable under GDPR, UK GDPR, FADP,
                  CCPA/CPRA, PIPEDA, and other relevant privacy laws.
                </p>
                <p className="mt-4">
                  Requests can be submitted via email to{" "}
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>
                  . We will respond to all verified requests in accordance with
                  applicable legal requirements and within the timeframes
                  mandated by law.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>
                Legal Frameworks &amp; International Transfers
              </dt>
              <dd className={DD_CLASS}>
                <p>
                  Our privacy practices are designed to comply with applicable
                  data protection frameworks, including the General Data
                  Protection Regulation (GDPR) for the EU, Iceland, Norway, and
                  Liechtenstein; UK GDPR; the Federal Act on Data Protection
                  (FADP) for Switzerland; applicable US federal and state privacy
                  laws (including the CCPA); Canada’s PIPEDA; POPIA (South
                  Africa); the Privacy Act (Australia); and the Privacy Act 2020
                  (New Zealand). Users accessing our services from other regions
                  are subject to their applicable local privacy laws.
                </p>
                <p className="mt-4">
                  iServiceWeb is based in the United States, and the third-party
                  service providers we use may process data in the United States
                  or other jurisdictions where they operate, subject to
                  appropriate safeguards where required by law.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Changes to This Privacy Policy</dt>
              <dd className={DD_CLASS}>
                <p>
                  We may update this Privacy Policy from time to time and will
                  notify users of material changes via email or by posting the
                  updated policy and effective date on our website. Please
                  review this policy periodically for updates.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Contact Us</dt>
              <dd className={DD_CLASS}>
                <p>
                  If you have any questions or concerns regarding your privacy,
                  this policy, or our{" "}
                  <Link to="/terms" className={LINK_CLASS}>
                    Terms of Service
                  </Link>
                  , please contact us at:
                </p>
                <p className="mt-3 font-medium text-gray-900 dark:text-[#f4f4f6]">iServiceWeb</p>
                <p>
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>
                </p>
                <p>New York, NY, United States</p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Version &amp; Effective Date</dt>
              <dd className={DD_CLASS}>
                <p>
                  Version {VERSION}, Effective Date: {EFFECTIVE_DATE}
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
