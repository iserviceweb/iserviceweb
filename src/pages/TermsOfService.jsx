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

function TermsOfService() {
  return (
    <div className="bg-[#FBFCFD] dark:bg-[#121216]">
      <div className="relative isolate mx-auto max-w-2xl px-6 pt-32 pb-16 sm:pt-40 sm:pb-20 lg:px-8 lg:pt-40 lg:pb-28">
        <div className="pb-12 sm:pb-16">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] max-sm:text-[1.72rem] leading-normal tracking-tighter font-normal text-gray-900 dark:text-[#f4f4f6]">
            Terms of Service
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            Please read our Terms of Service carefully before using our website
            and services.
          </p>
        </div>

        <div className="border-t border-gray-100 dark:border-[#2b2b38]">
          <dl className="divide-y divide-gray-100 dark:divide-[#2b2b38]">
            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Company &amp; Services</dt>
              <dd className={DD_CLASS}>
                <p>
                  iServiceWeb is a United States-based service provider offering
                  professional web development, maintenance, and digital support
                  services for individuals and businesses. Our services include
                  website updates, domain and email solutions, troubleshooting,
                  technical consulting, and ongoing client support.
                </p>
                <p className="mt-4">
                  Our services are provided solely for lawful personal and
                  internal business purposes. You may not use our services for
                  any illegal, unauthorized, or prohibited activities.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>User Age</dt>
              <dd className={DD_CLASS}>
                <p>
                  Our services are not intended for children under the age of
                  13. Users under 18 years of age may request services only with
                  the involvement and consent of a parent or legal guardian. By
                  using our services, you represent that you meet these age
                  requirements or have obtained the required consent.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Payments, Billing &amp; Subscriptions</dt>
              <dd className={DD_CLASS}>
                <p>
                  Users cannot create accounts or upload content directly on our
                  website. Personal information is collected only as necessary
                  for service delivery, subscription management, and payment
                  processing. Customer billing profiles are managed through
                  Stripe, not directly on our website.
                </p>
                <p className="mt-4">
                  We provide service quotes in USD based on your selected plan
                  and project requirements. One-time service payments,
                  subscriptions, and recurring charges are processed securely
                  through Stripe, and iServiceWeb does not store full credit or
                  debit card details.
                </p>
                <p className="mt-4">
                  All subscription billing, cancellations, and payment method
                  updates are managed through Stripe. Clients may cancel
                  subscriptions at any time in accordance with our{" "}
                  <a href="#return" className={LINK_CLASS}>
                    Refund Policy
                  </a>
                  .
                </p>
              </dd>
            </div>

            <div id="project-work" className={ROW_CLASS}>
              <dt className={DT_CLASS}>Project Work &amp; Delivery</dt>
              <dd className={DD_CLASS}>
                <p>
                  Project work is separate from routine maintenance unless a
                  written agreement says otherwise. Each project begins with a
                  written estimate or Statement of Work (SOW) describing the
                  scope, deliverables, timeline, and pricing. Work begins after
                  written approval and any required deposit.
                </p>
                <p className="mt-4">
                  Unless the estimate or SOW states otherwise, project work
                  includes up to two rounds of revisions within the approved
                  scope. Additional features, layout changes, or re-testing
                  following client or third-party changes inside the CMS are
                  billed separately.
                </p>
                <p className="mt-4">
                  Engineering work is complete once the agreed deliverable has
                  been built, tested across devices, and demonstrated on a
                  staging or development environment, or through a video
                  walkthrough. A client&apos;s internal review or live publishing
                  schedule does not delay engineering completion or milestone
                  invoicing.
                </p>
                <p className="mt-4">
                  Clients are responsible for providing required copy, media,
                  access, and approvals within the agreed timeline and for
                  designating an authorized decision-maker for project approvals
                  and billing. If a project is delayed for more than 14 business
                  days because required client content or feedback is missing,
                  iServiceWeb may invoice completed work and close the active
                  sprint. Resuming may require re-testing or scheduling
                  adjustments.
                </p>
                <p className="mt-4">
                  Project work is invoiced at agreed milestones or upon staging
                  completion; ongoing project hours are billed monthly.
                  Questions about itemized hours or deliverables must be
                  raised within 7 business days for timely review. This invoice
                  review period does not replace or shorten the formal dispute
                  resolution process or claim periods described in these Terms.
                </p>
              </dd>
            </div>

            <div id="return" className={ROW_CLASS}>
              <dt className={DT_CLASS}>Refund Policy</dt>
              <dd className={DD_CLASS}>
                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Refund Eligibility
                </h2>
                <p className="mt-1">
                  iServiceWeb offers a limited refund window for new
                  subscriptions. New subscriptions are eligible for a full
                  refund within 7 days of the original purchase date, provided
                  that no substantial work has begun. Once service activity
                  starts, the subscription is considered active and no refund
                  will be issued.
                </p>
                <p className="mt-4">
                  After the 7-day period, all payments are non-refundable.
                  Cancellations made after this window will prevent future
                  billing but will not result in a refund for charges already
                  processed.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Definition of Substantial Work
                </h2>
                <p className="mt-1">
                  For the purposes of this policy, “substantial work” includes,
                  but is not limited to, any of the following:
                </p>
                <ul className="list-disc ml-6 mt-2 space-y-1">
                  <li>Client onboarding or intake has begun</li>
                  <li>
                    Access has been granted to websites, hosting providers,
                    domains, or third-party services
                  </li>
                  <li>
                    An initial review, audit, or technical assessment has been
                    completed
                  </li>
                  <li>
                    A strategy, kickoff, or onboarding call has taken place
                  </li>
                  <li>
                    Any setup, configuration, maintenance, or development work
                    has started
                  </li>
                  <li>
                    Time has been allocated and work has been scheduled
                    specifically for the client
                  </li>
                </ul>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Refund Requests and Processing
                </h2>
                <p className="mt-1">
                  Refund requests within the eligible window must be submitted
                  by contacting us:
                </p>
                <ul className="list-disc ml-6 mt-2">
                  <li>
                    Email:{" "}
                    <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                      support@iserviceweb.io
                    </a>
                  </li>
                </ul>
                <p className="mt-2">
                  Approved refunds are issued to the original payment method and
                  processed according to Stripe’s billing timelines.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Policy Changes
                </h2>
                <p className="mt-1">
                  iServiceWeb reserves the right to modify or update this refund
                  policy at any time. Changes take effect immediately upon
                  posting on our website. Continued use of our services
                  constitutes acceptance of the updated policy.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Prohibited Activities</dt>
              <dd className={DD_CLASS}>
                <p>
                  By using our website and services, you agree to refrain from
                  engaging in any of the following activities:
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Illegal Activities
                </h2>
                <p className="mt-1">
                  You may not use our website or services for any unlawful
                  purpose, including copyright infringement, fraud, or any
                  activity that violates applicable local, state, national, or
                  international laws.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Harmful or Abusive Conduct
                </h2>
                <p className="mt-1">
                  You may not submit or request work involving defamatory,
                  harassing, discriminatory, or otherwise unlawful material, nor
                  send unsolicited communications, spam, or phishing attempts
                  through our website or support channels.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Malicious Software &amp; Unauthorized Access
                </h2>
                <p className="mt-1">
                  You may not transmit malicious software, viruses, or harmful
                  code, or attempt to gain unauthorized access to our website,
                  systems, or networks associated with iServiceWeb.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Impersonation &amp; Privacy Violations
                </h2>
                <p className="mt-1">
                  You may not impersonate other individuals or entities, falsely
                  represent your affiliation with any person or organization, or
                  share personal or confidential information about others
                  without their authorization.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Reporting Violations
                </h2>
                <p className="mt-1">
                  If you become aware of any activity or security concern
                  violating these Terms, please report it to us promptly at{" "}
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>
                  .
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Consequences of Violations</dt>
              <dd className={DD_CLASS}>
                <p>
                  iServiceWeb reserves the right to investigate and take
                  appropriate action against anyone who violates these Terms or
                  engages in prohibited activities. Such actions may include
                  suspension or termination of service access and legal action
                  as permitted by law. By using our services, you acknowledge
                  and agree that violations may result in these consequences.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Third-Party Advertisements</dt>
              <dd className={DD_CLASS}>
                <p>
                  iServiceWeb does not display or host third-party
                  advertisements on our website.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Cookie &amp; Analytics Opt-Out</dt>
              <dd className={DD_CLASS}>
                <p>
                  We use cookies and analytics tools to improve your experience
                  on our website. When you first visit our site, a cookie
                  consent popup will appear. You may opt out of non-essential
                  cookies and analytics tracking by declining in this popup.
                </p>
                <p className="mt-4">
                  Essential cookies required for website functionality will
                  still be used, but no non-essential cookies or analytics data
                  will be collected if you choose to decline. You can also
                  manage your preferences at any time through your browser
                  settings.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>
                Dispute Resolution &amp; Arbitration (United States)
              </dt>
              <dd className={DD_CLASS}>
                <p>
                  At iServiceWeb, we are committed to providing a fair and
                  efficient process for resolving any disputes arising during
                  our services. If a dispute arises between you and
                  iServiceWeb, you agree to first initiate informal negotiations
                  to seek an amicable resolution.
                </p>
                <p className="mt-4">
                  <strong>Informal Negotiations:</strong> To initiate informal
                  negotiations, contact our support team at{" "}
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>{" "}
                  with a clear and detailed description of your concern or
                  dispute so we can properly review and respond.
                </p>
                <p className="mt-4">
                  <strong>Mediation Period:</strong> Parties involved in a
                  dispute must engage in informal negotiations for at least 30
                  days before initiating arbitration proceedings.
                </p>
                <p className="mt-4">
                  <strong>Arbitration:</strong> If a resolution cannot be
                  reached after the 30-day informal negotiation period, the
                  dispute will be submitted to binding arbitration in New York,
                  United States, in accordance with applicable laws and
                  regulations.
                </p>
                <p className="mt-4">
                  <strong>Arbitration Fees:</strong> Each party is responsible
                  for their respective arbitration fees. iServiceWeb will not
                  cover arbitration fees if they are deemed excessive.
                </p>
                <p className="mt-4">
                  <strong>Timeframe for Filing Claims:</strong> Users must bring
                  a claim within six months after the incident. Subscription and
                  refund-related disputes are governed by our{" "}
                  <a href="#return" className={LINK_CLASS}>
                    Refund Policy
                  </a>
                  , including the 7-day refund window and the definition of
                  “substantial work.”
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Limitation of Liability</dt>
              <dd className={DD_CLASS}>
                <p>
                  While we strive to provide high-quality web development and
                  digital services, iServiceWeb cannot guarantee specific
                  outcomes or results. Total liability for any claims, damages,
                  or losses arising from the use of our website or services is
                  limited to the lesser of $10,000 USD or the total amount paid
                  by the client for the services giving rise to the claim.
                </p>
                <p className="mt-4">
                  iServiceWeb is not responsible for any indirect, incidental,
                  or consequential damages, including loss of revenue, data, or
                  business opportunities, arising from the use of our website,
                  services, or any linked third-party content.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>
                Privacy, Accessibility &amp; Intellectual Property
              </dt>
              <dd className={DD_CLASS}>
                <h2 className="text-base font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Data Privacy &amp; GDPR Compliance
                </h2>
                <p className="mt-1">
                  We are committed to protecting your data and complying with
                  applicable data protection laws, including the General Data
                  Protection Regulation (GDPR). By using our services, you
                  agree to our{" "}
                  <Link to="/privacy" className={LINK_CLASS}>
                    Privacy Policy
                  </Link>
                  , which outlines how we collect, use, and protect your
                  personal information, as well as your rights to access,
                  rectify, or erase your data.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Accessibility Statement
                </h2>
                <p className="mt-1">
                  If you encounter accessibility issues, contact us at{" "}
                  <a className={LINK_CLASS} href="mailto:support@iserviceweb.io">
                    support@iserviceweb.io
                  </a>
                  , and we will make reasonable efforts to ensure a seamless
                  experience.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Intellectual Property &amp; Copyright
                </h2>
                <p className="mt-1">
                  All content, design, and intellectual property displayed on
                  our website are protected by copyright laws. You may not
                  reproduce, distribute, or use our content without express
                  permission. If you believe your intellectual property rights
                  have been infringed upon on our website, please contact us.
                </p>

                <h2 className="text-base font-semibold mt-4 text-gray-900 dark:text-[#f4f4f6]">
                  Portfolio &amp; Marketing Use
                </h2>
                <p className="mt-1">
                  Unless the applicable project agreement states otherwise, you
                  grant iServiceWeb a perpetual, worldwide, non-exclusive,
                  royalty-free license to display completed deliverables
                  created by iServiceWeb for you, including screenshots and
                  publicly available links, in our portfolio, case studies,
                  website, social media, proposals, and other marketing
                  materials. We may identify you by business name and use your
                  logo solely to attribute and describe the work. This license
                  does not transfer ownership of the deliverables or your
                  underlying content to iServiceWeb.
                </p>
                <p className="mt-4">
                  We may exercise this right after the work or relevant portion
                  is publicly launched or otherwise made public by you. We will
                  not disclose your confidential information, personal data,
                  or unpublished work without your prior written consent. You
                  represent that you have authority to grant rights to any
                  names, logos, or materials you provide for attribution.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Compliance &amp; Governing Law</dt>
              <dd className={DD_CLASS}>
                <p>
                  By using our services, you agree to comply with all applicable
                  local, state, national, and international laws and
                  regulations. These Terms are governed by the laws of the
                  United States and the State of New York, without regard to
                  conflict-of-law principles.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Contact Information</dt>
              <dd className={DD_CLASS}>
                <p>
                  If you have questions about these Terms, our services,
                  billing, refunds, or privacy practices, or need to initiate a
                  dispute or request, you may contact us using the information
                  below.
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
              <dt className={DT_CLASS}>Updates to These Terms</dt>
              <dd className={DD_CLASS}>
                <p>
                  We may update these Terms from time to time and notify users
                  of material changes via email or by posting the updated Terms
                  on our website.
                </p>
              </dd>
            </div>

            <div className={ROW_CLASS}>
              <dt className={DT_CLASS}>Effective Date</dt>
              <dd className={DD_CLASS}>
                <p>
                  Version {VERSION}, {EFFECTIVE_DATE}
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default TermsOfService;
