import { Link } from "react-router-dom";
import web_design_concept from "../assets/web_design_concept.png";

const LINK_CLASS =
  "font-medium text-[#5A00CC] dark:text-[#c9a6ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline decoration-[#8A1DFF]";

function ServiceScope() {
  return (
    <div className="relative isolate overflow-hidden bg-[#dbdfe2] dark:bg-[#121216] mx-auto max-sm:py-20 sm:pt-20 lg:pt-20  px-6 py-24 sm:py-32  lg:overflow-visible lg:px-0">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 w-full h-full  overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-[max(50%,25rem)] h-[64rem] w-[128rem] -translate-x-1/2 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-200 dark:stroke-[#2b2b38]"
        >
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="service-scope-pattern"
              width={350}
              height={350}
              patternUnits="userSpaceOnUse"
            >
              <path d="M200 0 V350 M0 200 H350" strokeWidth={1} fill="none" />
            </pattern>
          </defs>

          <rect
            fill="url(#service-scope-pattern)"
            width="100%"
            height="100%"
            strokeWidth={0}
          />
        </svg>
      </div>

      <div className="flex justify-between max-sm:px-0 px-4 mx-auto max-w-screen-xl lg:max-w-4xl md:max-w-2xl relative isolate pt-12 sm:pt-20 lg:pt-20 lg:px-2">
        <article className="mx-auto w-full text-gray-700 dark:text-[#d4d4de]">
          <header className="mb-4 lg:mb-6">
            <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 dark:text-[#f4f4f6]">
              Web Maintenance{" "}
              <span className="text-[#8A1DFF] dark:text-[#b388ff] font-semibold">
                Service Scope
              </span>
            </h1>
            <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-700 dark:text-[#d4d4de] montserrat-font">
              This page outlines what is included in our monthly website
              maintenance plans, how to submit requests, and how project work
              is scoped, delivered, and billed.
            </p>
          </header>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Plans & Inclusions
            </h2>

            {/* Essential Plan */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-[#f4f4f6] mt-6">
              Essential Maintenance{" "}
              <span className="inline-flex whitespace-nowrap rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-gradient-to-r from-[#E2F8FC] to-[#F2E9FF] px-3 py-1 text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff] align-middle">
                $100/month &middot; $1,150/year
              </span>
            </h3>
            <ul className="list-disc list-inside mt-2 ">
              <li>
                <strong>Security & Health:</strong> Monthly audit of SSL,
                security headers, and platform stability.
              </li>
              <li>
                <strong>Monthly Update:</strong> Two “Quick-Fix” or content
                updates per month, up to 30 minutes per update.
              </li>
              <li>
                <strong>Monitoring:</strong> Real-time uptime, domain, and
                hosting alerts with business-hours response.
              </li>
              <li>
                <strong>Device Testing:</strong> Regular mobile-responsiveness
                and browser compatibility checks.
              </li>
              <li>
                <strong>Bug Fixes:</strong> Priority troubleshooting for
                existing site features, capped at 30 minutes per issue.
              </li>
            </ul>

            {/* Standard Plan */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-[#f4f4f6] mt-6">
              Standard Maintenance{" "}
              <span className="inline-flex whitespace-nowrap rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-gradient-to-r from-[#E2F8FC] to-[#F2E9FF] px-3 py-1 text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff] align-middle">
                $225/month &middot; $2,650/year
              </span>
            </h3>
            <ul className="list-disc list-inside mt-2 ">
              <li>
                <strong>Site Improvements:</strong> Up to 3 hours per month for
                minor layout, design, or functional updates.
              </li>
              <li>
                <strong>Performance Optimization:</strong> Monthly audits to
                improve site speed and optimize images/code.
              </li>
              <li>
                <strong>Platform Updates:</strong> Management of all plugins,
                themes, and third-party integrations.
              </li>
              <li>
                <strong>Security Hardening:</strong> Proactive malware scans and
                database backups to maintain site integrity.
              </li>
              <li>
                <strong>Priority Support:</strong> Response within 24 hours for
                all requests.
              </li>
            </ul>

            {/* Premium Plan */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-[#f4f4f6] mt-6">
              Premium Maintenance{" "}
              <span className="inline-flex whitespace-nowrap rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-gradient-to-r from-[#E2F8FC] to-[#F2E9FF] px-3 py-1 text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff] align-middle">
                $450/month &middot; $5,350/year
              </span>
            </h3>
            <ul className="list-disc list-inside mt-2 ">
              <li>
                <strong>Priority Development:</strong> Up to 8 hours per month
                for high-priority design, layout, or functional updates.
              </li>
              <li>
                <strong>Urgent Support:</strong> Same-day support by text or
                phone during business hours for urgent issues.
              </li>
              <li>
                <strong>Strategic Growth:</strong> Monthly 30-minute
                consultation to review analytics, UX, and growth opportunities.
              </li>
              <li>
                <strong>Technical SEO:</strong> Monthly audit of broken links,
                metadata, and search visibility to maintain search performance.
              </li>
              <li>
                <strong>Site Stability Review:</strong> Monthly audit to ensure
                your website is secure, up-to-date, and performing optimally.
                Includes checks for broken links, plugin/theme updates, and
                platform-specific best practices to prevent technical issues.
              </li>
         
            </ul>
            <br/>
              <p>
                <strong>Note:</strong> Maintenance plan inclusions are limited
                to the services and hours listed above. New pages or landing
                pages, full redesigns, A/B test setup, conversion optimization
                projects, and significant functionality changes require a
                separate project quote unless explicitly included in a written
                agreement.
              </p>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Out-of-Scope / Exclusions
            </h2>
            <p className="">
              The following are{" "}
              not included in any maintenance plan and will require a separate
              project quote:
            </p>
            <div className="mt-2 space-y-3 text-gray-700 dark:text-[#d4d4de]">
              <p>
                <strong>New Pages & Features:</strong> New landing pages,
                large-scale redesigns, significant functionality changes, or
                complex third-party integrations.
              </p>
              <p>
                <strong>Testing & Optimization Projects:</strong> A/B test
                setup and conversion experiments are separate projects, except
                for work explicitly included in a written agreement.
              </p>
              <p>
                <strong>Defining a &quot;Task&quot;:</strong> Maintenance tasks refer to
                discrete updates (text changes, image swaps, or CSS tweaks) that
                fit within your plan&apos;s allocated time.
              </p>
              <p>
                <strong>Platform Migrations:</strong> Moving to a new CMS,
                domain transfers, or major architecture changes.
              </p>
              <p>
                <strong>Professional Services:</strong> Hosting setup,
                professional email (Google Workspace/Outlook), marketing/SEO
                strategy, and standalone accessibility or SEO audits. Setup
                assistance for domains and hosting is available at standard
                hourly rates. The monthly technical SEO audit listed in Premium
                remains included in that plan.
              </p>
              <p>
                <strong>Third-Party Costs:</strong> Any costs for plugins,
                themes, licenses, or software are the responsibility of the
                client.
              </p>
              <p>
                <strong>Large-scale Content:</strong> Extensive copywriting or
                original graphic design/branding assets.
              </p>
              <p>
                <strong>Project vs. Maintenance:</strong> Any request exceeding
                the scope of &quot;routine maintenance&quot; or your plan&apos;s allotted time
                will be quoted as a separate project or billed at an hourly
                rate.
              </p>
            </div>
            <p className="mt-4 ">
              Extra work will always require client approval before it is
              performed or billed. Need something outside your plan?{" "}
              <Link
                to="/connect?service=custom-website"
                className={LINK_CLASS}
              >
                Request a project quote
              </Link>{" "}
              or{" "}
              <Link
                to="/connect?service=free-consultation"
                className={LINK_CLASS}
              >
                book a free consultation
              </Link>
              .
            </p>
          </section>

          <figure className="my-8 montserrat-font">
            <img
              src={web_design_concept}
              alt="Web design concept illustration"
              className="rounded-lg shadow-lg w-full max-w-2xl mx-auto"
              width={1536}
              height={1024}
            />
          </figure>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Project-Based Website Services &amp; Delivery Policy
            </h2>
            <p className="text-gray-700 dark:text-[#d4d4de] leading-relaxed">
              Beyond ongoing monthly maintenance plans, iServiceWeb provides
              custom website builds, redesigns, landing pages, interactive
              feature development, and targeted optimization or SEO projects
              for non-subscribed and subscribed clients alike. Because project
              work falls outside routine monthly maintenance, it is governed
              by the following strict delivery and billing terms:
            </p>

            <section className="mt-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
                How We Work
              </h3>
              <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-[#d4d4de]">
                <li>
                <strong>Define the project:</strong> We agree on the
                deliverables, timeline, and price in a written estimate or
                Statement of Work before work begins.
                </li>
                <li>
                <strong>Build and test:</strong> We develop the agreed work,
                test it across devices, and demonstrate it on staging or in a
                video walkthrough.
                </li>
                <li>
                <strong>Review and refine:</strong> You provide feedback and
                receive up to two revision rounds within the agreed scope.
                Additional requests are handled as separately billed work.
                </li>
                <li>
                <strong>Complete and bill:</strong> Staging demonstration
                marks engineering completion; invoicing follows the agreed
                milestones even if your team schedules live publication later.
                </li>
              </ol>
            </section>

            <section className="mt-8">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
                Delivery &amp; Billing Terms
              </h3>
              <div className="space-y-4 text-gray-700 dark:text-[#d4d4de]">
                <p>
                  <strong>Defined Scope &amp; Pre-Approval:</strong> Every
                  project begins with a written estimate or Statement of Work
                  (SOW) outlining deliverables, timeline, and estimated hours
                  or fixed pricing. Work does not begin until written approval
                  (and any required deposit) is received.
                </p>
                <p>
                  <strong>What Counts as Project Work (vs. Maintenance):</strong>{" "}
                  Any multi-step build, custom CMS structure, interactive
                  component/modal, new page, third-party integration, or
                  cumulative requests exceeding routine plan hours are billed
                  as project work.
                </p>
                <p>
                  <strong>
                    Staging Completion &amp; &quot;Built vs. Published&quot; Rule:
                  </strong>{" "}
                  A deliverable is considered complete once it has been built,
                  tested across devices, and demonstrated on a
                  staging/development environment (or via video walkthrough).
                  If a client requests a hold on publishing to the live site
                  while awaiting internal review, final copy, or team assets,
                  the engineering work is still billable upon staging
                  completion.
                </p>
                <p>
                  <strong>Client Delays &amp; Hold Policy:</strong> Clients are
                  responsible for providing required copy, media, credentials,
                  and approvals within the agreed timeline. If a project is
                  paused or delayed for more than 14 business days due to
                  missing client content or feedback, iServiceWeb reserves the
                  right to invoice for all completed work to date and close the
                  active sprint. Resuming work after an extended hold may
                  require re-testing or scheduling adjustments.
                </p>
                <p>
                  <strong>Revisions &amp; Additional Requests:</strong> Project
                  estimates include up to two (2) rounds of revisions within
                  the original scope. Additional feature requests, layout
                  changes, or re-testing caused by third-party/client edits
                  inside the CMS (such as Webflow) are tracked and billed
                  separately.
                </p>
                <p>
                  <strong>Single Point of Contact:</strong> For project
                  approvals and billing, the client must designate an
                  authorized decision-maker. Once work is approved or
                  demonstrated on staging, invoices are due per the stated
                  invoice terms regardless of internal client launch schedules.
                </p>
              </div>
            </section>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Request Submission &amp; Turnaround
            </h2>

            <p className="">
              To ensure a prompt response, all routine maintenance requests must
              be submitted via email to{" "}
              <a
                className="text-[#5A00CC] dark:text-[#c9a6ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline decoration-[#8A1DFF]"
                href="mailto:support@iserviceweb.io"
              >
                <strong>support@iserviceweb.io</strong>
              </a>
              . Include the affected page URL, a clear description of the
              requested change or issue, any relevant copy or assets, and
              urgency level. Urgent Premium plan issues may also be submitted
              by text or phone during business hours.
            </p>
            <div className="mt-4 space-y-3 text-gray-700 dark:text-[#d4d4de]">
              <p>
                <strong>Business Hours:</strong> Monday–Friday, 8am–5pm ET
                (Eastern Time).
              </p>
              <p>
                <strong>Essential Plan:</strong> Initial response within 48
                hours. Task completion typically within 3–5 business days.
              </p>
              <p>
                <strong>Standard Plan:</strong> Initial response within 24
                hours. Task completion typically within 1–2 business days.
              </p>
              <p>
                <strong>Premium Plan:</strong> Priority response within 12 hours
                (same-day). Task completion typically within 24 hours for minor
                updates.
              </p>
            </div>
            <p className="mt-4 text-sm italic">
              Note: Complex functional changes or large-scale updates may
              require additional time regardless of tier, which will be
              communicated upon receipt of the request.
            </p>
          </section>

          <section className="mt-8 montserrat-font border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Billing & Policy
            </h2>
            <div className="space-y-3 text-gray-700 dark:text-[#d4d4de]">
              <p>
                <strong>Automatic Billing:</strong> Subscriptions are billed
                monthly or yearly via Stripe. Yearly plans include a $50
                discount.
              </p>
              <p>
                <strong>No Rollover Policy:</strong> To ensure consistent
                availability for all partners, unused monthly hours or tasks do
                not roll over to the following month.
              </p>
              <p>
                <strong>Management:</strong> Clients may manage their
                subscription at any time—update payment methods, upgrade,
                downgrade, or cancel via the client portal.
              </p>
              <p>
                <strong>Refund Policy:</strong> New subscriptions may qualify
                for a full refund within 7 days of purchase, provided no
                substantial work has begun. Once service activity starts,
                payments are non-refundable. See our{" "}
                <Link to="/terms#return" className={LINK_CLASS}>
                  Terms of Service
                </Link>{" "}
                for full refund eligibility details.
              </p>
              <p>
                <strong>Project Invoicing &amp; Dispute Window:</strong> Project
                work is billed upon milestone or staging completion (or monthly
                for ongoing project hours). Any questions regarding itemized
                hours or deliverables must be raised within 7 business days of
                invoice receipt for timely review. This invoice review period
                does not replace or shorten the formal dispute resolution
                process or claim periods described in our{" "}
                <Link to="/terms" className={LINK_CLASS}>
                  Terms of Service
                </Link>
                .
              </p>
            </div>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Client Responsibilities
            </h2>
            <div className="mt-2 space-y-3 text-gray-700 dark:text-[#d4d4de]">
              <p>
                <strong>Platform Access:</strong> Provide necessary credentials
                (CMS login, GitHub, Webflow, or FTP/SFTP) to perform updates.
              </p>
              <p>
                <strong>Clear Briefing:</strong> Provide specific instructions,
                copy, and high-resolution files for all requested content
                changes.
              </p>
              <p>
                <strong>Site Integrity:</strong> Ensure the website is in a
                maintainable state and notify us of any third-party changes made
                to the code.
              </p>
              <p>
                <strong>Authorized Billing &amp; Approval Contact:</strong>{" "}
                Designate a primary point of contact for project sign-offs and
                invoice approvals, and provide final content/assets on schedule
                so completed staging work is not held indefinitely.
              </p>
            </div>
          </section>

          <section className="mt-12 mb-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-[#f4f4f6] mb-4">
              Manage Your Subscription
            </h2>

            <p>
              To update your plan, change your payment method, or cancel your
              subscription, please use our secure billing portal. Log in with
              the email used at purchase:{" "}
              <a
                className="text-[#5A00CC] dark:text-[#c9a6ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline decoration-[#8A1DFF]"
                href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>Manage Your Subscription</strong>
              </a>
            </p>

            <p className="mt-2 text-sm text-gray-700 dark:text-[#d4d4de]">
              <strong className="text-gray-900 dark:text-[#f4f4f6]">Quick steps:</strong> 1) Click
              the link above, 2) Log in with your purchase email, 3) Select the
              plan or billing option you want to change.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}


export default ServiceScope;