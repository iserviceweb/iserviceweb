import web_design_concept from "../assets/web_design_concept.png";
import { Link } from "react-router-dom";

function ServiceScope() {
  return (
    <div className="relative isolate overflow-hidden bg-[#dbdfe2] mx-auto max-sm:py-20 sm:pt-20 lg:pt-44  px-6 py-24 sm:py-32  lg:overflow-visible lg:px-0">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 w-full h-full  overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-[max(50%,25rem)] h-[64rem] w-[128rem] -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-200"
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

      <div className="flex justify-between max-sm:px-0 px-4 mx-auto max-w-screen-xl lg:max-w-4xl md:max-w-2xl relative isolate  pt-12 lg:px-2 ">
        <article className="mx-auto w-full format format-sm sm:format-base lg:format-lg format-blue dark:format-invert">
          <header className="mb-4 lg:mb-6 not-format">
            <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900">
              Web Maintenance{" "}
              <span className="text-[#8A1DFF] font-semibold">
                Service Scope
              </span>
            </h1>
            <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
              This page defines exactly what is included in each monthly web
              maintenance subscription, how to submit requests, and what is
              considered out-of-scope.
            </p>
          </header>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Plans & Inclusions
            </h2>

            {/* Essential Plan */}
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Essential Maintenance — $100/month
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
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Standard Maintenance — $225/month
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
                <strong>Priority Support:</strong> Guaranteed response within 24
                hours for all requests.
              </li>
            </ul>

            {/* Premium Plan */}
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Premium Maintenance — $450/month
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
            <section className="mt-12 montserrat-font">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Project-Based Website Services
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Beyond ongoing maintenance, we offer web production and custom
                website builds, focused landing pages, A/B testing and
                conversion optimization, and foundational SEO and accessibility
                improvements. These services are scoped and quoted separately
                based on the project requirements.
              </p>
              <p className="mt-4 text-gray-700">
                For a project estimate, please{" "}
                <Link
                  to="/connect"
                  className="text-[#5A00CC] hover:text-[#6A1FCC] font-semibold underline"
                >
                  contact us
                </Link>{" "}
                with your goals, desired deliverables, and timeline. We’ll
                review the scope and provide a tailored proposal before work
                begins.
              </p>
            </section>
          </section>

          <figure className="my-8 montserrat-font">
            <img
              src={web_design_concept}
              alt="Website maintenance illustration"
              className="rounded-lg shadow-lg w-full max-w-2xl mx-auto"
              width={1536}
              height={1024}
            />
          </figure>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Request Submission & Turnaround
            </h2>

            <p className="">
              To ensure a prompt response, all maintenance requests must be
              submitted via email to{" "}
              <a
                className="text-[#5A00CC] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                href="mailto:support@iserviceweb.io"
              >
                <strong>support@iserviceweb.io</strong>
              </a>{" "}
              with the following:
            </p>
            <ul className="list-disc list-inside mt-4 space-y-3 ">
              <li>
                <strong>Essential Plan:</strong> Initial response within 48
                hours. Task completion typically within 3–5 business days.
              </li>
              <li>
                <strong>Standard Plan:</strong> Initial response within 24
                hours. Task completion typically within 1–2 business days.
              </li>
              <li>
                <strong>Premium Plan:</strong> Priority response within 12 hours
                (same-day). Task completion typically within 24 hours for minor
                updates.
              </li>
            </ul>
            <p className="mt-4 text-sm ">
              *Note: Complex functional changes or large-scale updates may
              require additional time regardless of tier, which will be
              communicated upon receipt of the request.*
            </p>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Out-of-Scope / Exclusions
            </h2>
            <p className="">
              The following are{" "}
              <strong>not included in any maintenance plan</strong> and will
              require a separate project quote:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ">
              <li>
                <strong>New Pages & Features:</strong> New landing pages,
                large-scale redesigns, significant functionality changes, or
                complex third-party integrations.
              </li>
              <li>
                <strong>Testing & Optimization Projects:</strong> A/B test
                setup and conversion experiments are separate projects, except
                for work explicitly included in a written agreement.
              </li>
              <li>
                <strong>Defining a &quot;Task&quot;:</strong> Maintenance tasks refer to
                discrete updates (text changes, image swaps, or CSS tweaks) that
                fit within your plan&apos;s allocated time.
              </li>
              <li>
                <strong>Platform Migrations:</strong> Moving to a new CMS,
                domain transfers, or major architecture changes.
              </li>
              <li>
                <strong>Professional Services:</strong> Hosting setup,
                professional email (Google Workspace/Outlook), marketing/SEO
                strategy, and standalone accessibility or SEO audits. The
                monthly technical SEO audit listed in Premium remains included
                in that plan.
              </li>
              <li>
                <strong>Third-Party Costs:</strong> Any costs for plugins,
                themes, licenses, or software are the responsibility of the
                client.
              </li>
              <li>
                <strong>Large-scale Content:</strong> Extensive copywriting or
                original graphic design/branding assets.
              </li>
              <li>
                <strong>Project vs. Maintenance:</strong> Any request exceeding
                the scope of &quot;routine maintenance&quot; or your plan&apos;s allotted time
                will be quoted as a separate project or billed at an hourly
                rate.
              </li>
            </ul>
            <p className="mt-4 ">
              Extra work will <strong>always require client approval</strong>{" "}
              before it is performed or billed.
            </p>
          </section>

          <section className="mt-8 montserrat-font border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Billing & Policy
            </h2>
            <ul className="list-disc list-inside space-y-2 ">
              <li>
                <strong>Automatic Billing:</strong> Subscriptions are billed
                monthly or yearly via Stripe. Yearly plans include a $50
                discount.
              </li>
              <li>
                <strong>No Rollover Policy:</strong> To ensure consistent
                availability for all partners, unused monthly hours or tasks do
                not roll over to the following month.
              </li>
              <li>
                <strong>Management:</strong> Clients may manage their
                subscription at any time—update payment methods, upgrade,
                downgrade, or cancel via the client portal.
              </li>
            </ul>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Client Responsibilities
            </h2>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>
                <strong>Platform Access:</strong> Provide necessary credentials
                (CMS login, GitHub, Webflow, or FTP/SFTP) to perform updates.
              </li>
              <li>
                <strong>Clear Briefing:</strong> Provide specific instructions,
                copy, and high-resolution files for all requested content
                changes.
              </li>
              <li>
                <strong>Site Integrity:</strong> Ensure the website is in a
                maintainable state and notify me of any third-party changes made
                to the code.
              </li>
            </ul>
          </section>

          <section className="mt-12 mb-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Manage Your Subscription
            </h2>

            <p>
              To update your plan, change your payment method, or cancel your
              subscription, please use our secure billing portal. Log in with
              the email used at purchase:{" "}
              <a
                className="text-[#5A00CC] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>Manage Your Subscription</strong>
              </a>
            </p>

            <p className="mt-2 text-sm text-gray-700">
              <strong className="text-gray-900">Quick steps:</strong> 1) Click
              the link above, 2) Log in with your purchase email, 3) Select the
              plan or billing option you want to change.
            </p>
          </section>
          {/* Add the rest of the content here, replacing class -> className and closing tags */}
        </article>
      </div>
    </div>
  );
}


export default ServiceScope;