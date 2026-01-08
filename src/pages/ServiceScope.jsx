import web_design_concept from "../assets/web_design_concept.png";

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

            {/* Basic Plan */}
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Basic Maintenance — $50/month
            </h3>
            <ul className="list-disc list-inside mt-2">
              <li>Minor updates (max 3 requests/month)</li>
              <li>Mobile-friendly checks</li>
              <li>Content refreshes (max 3 requests/month)</li>
              <li>Bug fixes</li>
            </ul>

            {/* Standard Plan */}
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Standard Maintenance — $100/month
            </h3>
            <p className="mt-2">Includes all Basic features plus:</p>
            <ul className="list-disc list-inside mt-2">
              <li>Performance monitoring</li>
              <li>Responsive checks</li>
              <li>Security & performance check</li>
            </ul>

            {/* Premium Plan */}
            <h3 className="text-xl font-bold text-gray-900 mt-6">
              Premium Maintenance — $200/month
            </h3>
            <p className="mt-2">Includes all Standard features plus:</p>
            <ul className="list-disc list-inside mt-2">
              <li>Advanced troubleshooting</li>
              <li>Multiple updates per month (up to 3 requests/month)</li>
              <li>Full support for high-priority issues</li>
            </ul>
            <section className="mt-12 montserrat-font">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Custom Website Build
              </h2>
              <p>
                We also offer fully custom website build for clients with unique
                requirements. Pricing varies based on the complexity and scope
                of the project.
              </p>
              <p className="mt-2">
                If you’re interested, please{" "}
                <a
                  href="#/connect"
                  className="text-[#8A1DFF] hover:text-[#6A1FCC] underline"
                >
                  contact us
                </a>{" "}
                and choose custom website build to discuss your project and
                receive a tailored quote.
              </p>
            </section>
          </section>

          <figure className="my-8 montserrat-font">
            <img
              src={web_design_concept}
              alt="Website maintenance illustration"
              className="rounded-lg shadow-lg w-full max-w-2xl mx-auto"
            />
            <figcaption className="text-center text-sm text-gray-500 mt-2">
              Digital illustration of website maintenance workflow
            </figcaption>
          </figure>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Request Submission
            </h2>
            <p>
              All maintenance requests must be submitted via email to{" "}
              <a
                className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                href="mailto:support@iserviceweb.io"
              >
                <strong>support@iserviceweb.io</strong>
              </a>
            </p>
            <p className="mt-2 font-semibold">Required information:</p>
            <ul className="list-disc list-inside mt-2">
              <li>Page URL or location of the issue</li>
              <li>Short description of the requested change</li>
              <li>Screenshots or reference files if applicable</li>
              <li>
                Credentials/access if your site is hosted on third-party
                platforms (Webflow, GitHub, etc.)
              </li>
            </ul>
            <p className="mt-2 font-semibold">Turnaround:</p>
            <ul className="list-disc list-inside mt-2">
              <li>
                Responses: 24–72 hours, sometimes sooner depending on workload
              </li>
              <li>
                Simple changes (color, text, small adjustments): usually fast
              </li>
              <li>
                Functional changes or rebranding: longer, depending on
                complexity
              </li>
            </ul>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Out-of-Scope / Exclusions
            </h2>
            <p>
              The following are{" "}
              <strong>not included in any maintenance plan</strong> and will
              require extra charges:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>New feature development or redesigns</li>
              <li>Platform migrations or domain transfers</li>
              <li>Hosting setup or management</li>
              <li>Professional email setup for your business</li>
              <li>SEO or marketing strategy</li>
              <li>Large-scale content creation</li>
              <li>Third-party costs (plugins, licenses, software)</li>
            </ul>
            <p className="mt-2">
              Extra work will <strong>always require client approval</strong>{" "}
              before it is performed or billed.
            </p>
          </section>

          <section className="mt-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Client Responsibilities
            </h2>
            <ul className="list-disc list-inside mt-2">
              <li>
                Provide access to your website or code (CMS login, GitHub,
                Webflow credentials, FTP/SFTP, etc.)
              </li>
              <li>
                Provide clear instructions and necessary files for content
                changes
              </li>
              <li>Ensure the site is in a maintainable state</li>
            </ul>
          </section>

          <section className="mt-12 mb-12 montserrat-font">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Billing & Renewal
            </h2>
            <ul className="list-disc list-inside mt-2">
              <ul className="list-disc list-inside mt-2">
                <li>
                  Subscriptions are billed monthly or yearly through Stripe
                </li>
                <li>
                  Yearly plans include a $50 savings compared to monthly billing
                </li>
                <li>Plans renew automatically unless canceled</li>
                <li>
                  Clients may manage their subscription at any time—update
                  payment methods, upgrade, downgrade, or cancel
                </li>
              </ul>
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
                className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>Manage Your Subscription</strong>
              </a>
            </p>

            <p className="mt-2 text-sm text-gray-700">
              <strong>Quick steps:</strong>
              1) Click the link above, 2) Log in with your purchase email, 3)
              Select the plan or billing option you want to change.
            </p>
          </section>
          {/* Add the rest of the content here, replacing class -> className and closing tags */}
        </article>
      </div>
    </div>
  );
}


export default ServiceScope;