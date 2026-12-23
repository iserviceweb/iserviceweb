import { useState } from "react";
import { Link } from "react-router-dom";

const LINK_CLASS =
  "font-medium text-[#8A1DFF] dark:text-[#b388ff] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:decoration-[#6A1FCC]";

const PricingFAQs = [
  {
    question: "Are hosting and domain services included in the pricing?",
    answer: (
      <p>
        Hosting and domain services are not included in maintenance or website
        build pricing. Clients are responsible for securing their own hosting
        and domain. Assistance with setup is available at standard hourly rates.
      </p>
    ),
  },
  {
    question: "Can iServiceWeb help with website updates?",
    answer: (
      <>
        <p>
          Yes. Website updates are a core part of what we do. We handle content
          updates, design adjustments, technical changes, performance
          improvements, and platform-related updates to keep your site accurate,
          functional, and aligned with your goals.
        </p>
        <p className="mt-4">
          Updates are completed within the scope of your plan, with care taken
          to preserve design consistency, responsiveness, and site stability.
          For larger or out-of-scope changes, we clearly outline options before
          any work begins.
        </p>
      </>
    ),
  },
  {
    question: "What services are included in domain transfers?",
    answer: (
      <>
        <p>
          We guide you through transferring or connecting your domain and handle
          the technical setup to ensure it works correctly with your website.
          This includes configuring DNS records, connecting the domain to
          hosting, and assisting with professional email setup when applicable.
        </p>
        <p className="mt-4">
          Domain registration, renewal fees, and third-party services are paid
          for directly by the client. We do not resell domains or hosting, but we
          manage the setup and configuration on your behalf to ensure everything
          is set up correctly.
        </p>
      </>
    ),
  },
  {
    question: "How does iServiceWeb handle custom website builds?",
    answer: (
      <>
        <p>
          Web production, landing pages, A/B testing and conversion
          optimization, and foundational SEO or accessibility improvements are
          scoped as projects outside monthly maintenance unless included in a
          written agreement.
        </p>
        <p className="mt-4">
          Each project begins with a written estimate or Statement of Work
          describing its deliverables, timeline, and price. Work begins after
          written approval and any required deposit. Depending on the project,
          the process may include wireframes, design, implementation, and
          cross-browser and device testing.
        </p>
        <p className="mt-4">
          We demonstrate completed engineering work on staging or in a video
          walkthrough. Estimates include up to two revision rounds within scope;
          additional requests and re-testing after client or third-party CMS
          changes are billed separately. See the{" "}
          <Link to="/service-scope" className={LINK_CLASS}>
            project delivery policy
          </Link>{" "}
          for staging, hold, and invoicing details.
        </p>
      </>
    ),
  },
  {
    question: "Are landing pages or A/B tests included in a maintenance plan?",
    answer: (
      <p>
        No. New landing pages, A/B test setup, and conversion experiments are
        separately scoped and quoted unless explicitly included in a written
        agreement. Premium includes a monthly technical SEO audit; it does not
        include A/B test implementation.
      </p>
    ),
  },
  {
    question: "What should I do if I encounter issues with my website?",
    answer: (
      <>
        <p>
          If you encounter an issue with your website, contact iServiceWeb
          through the designated support or contact channel associated with your
          plan. We will assess the issue, identify the cause, and provide
          guidance or resolution within the scope of your services.
        </p>
        <p className="mt-4">
          For active clients on maintenance or support plans, issues are
          addressed directly. For others, we will review the situation and
          outline next steps before any work begins so expectations are clear.
        </p>
      </>
    ),
  },
  {
    question: "Can I get expert consultation for my website strategies?",
    answer: (
      <p>
        Yes. We offer expert consultation focused on strategy, structure, and
        performance. This includes guidance on website architecture, user
        experience, technical direction, and alignment with your business goals.
        Consultations are practical and recommendation-driven, not generic
        advice, and are scoped based on your needs and selected services.
      </p>
    ),
  },
  {
    question: "What level of support is included with my plan?",
    answer: (
      <p>
        Support varies by plan. Essential includes business-hours response for
        monitoring alerts and capped troubleshooting; Standard includes a
        response within 24 hours; Premium includes same-day urgent support by
        text or phone during business hours. Included update hours and limits
        also vary. See the{" "}
        <Link to="/service-scope" className={LINK_CLASS}>
          full service scope
        </Link>{" "}
        for details.
      </p>
    ),
  },
  {
    question: "How can I get a price estimate for the services I need?",
    answer: (
      <>
        <p>
          To get an accurate price estimate, start by scheduling a free
          consultation or submitting a request through our{" "}
          <Link to="/connect" className={LINK_CLASS}>
            contact form
          </Link>
          . We review your goals, project scope, timeline, and any existing
          assets before recommending the most appropriate plan.
        </p>
        <p className="mt-4">
          Pricing is based on the level of work required, features needed, and
          ongoing support. Once we understand your needs, we provide a clear
          recommendation and outline the expected costs before any work begins.
        </p>
      </>
    ),
  },
  {
    question: "How does subscribing to a maintenance plan work?",
    answer: (
      <p>
        When you subscribe to a maintenance plan, your payment is processed
        securely through Stripe. Your subscription begins immediately and
        includes initial setup and onboarding. Billing occurs on a recurring
        monthly or annual basis, depending on the plan you select. You may
        cancel your subscription at any time through the Stripe customer portal,
        which will stop future billing. Refunds are subject to our{" "}
        <Link to="/terms" className={LINK_CLASS}>
          refund policy
        </Link>
        .
      </p>
    ),
  },
  {
    question: "When does work begin after I subscribe?",
    answer: (
      <p>
        Work begins after your initial onboarding and any required setup or
        kickoff call is completed. Once service activity starts, payments are
        non-refundable as outlined in our{" "}
        <Link to="/terms" className={LINK_CLASS}>
          refund policy
        </Link>
        .
      </p>
    ),
  },
];

const FAQPricing = () => {
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleFAQ = (question) => {
    setExpandedQuestion((prev) => (prev === question ? null : question));
  };

  return (
    <div className="relative isolate overflow-hidden bg-[#FBFCFD] dark:bg-[#121216] mx-auto max-w-4xl py-20 px-8 max-sm:py-6">
      <div>
        <h2 className="text-center pt-10 pb-4 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 dark:text-[#f4f4f6] lg:text-4xl md:text-3xl sm:text-[2rem]">
          Frequently Asked Questions
        </h2>
        <hr className="mb-10 border-gray-200 dark:border-[#2b2b38]" />

        {PricingFAQs.map((faq) => {
          const isThisOneOpen = expandedQuestion === faq.question;

          return (
            <div
              key={faq.question}
              className="mb-4 border-b border-gray-200 dark:border-[#2b2b38] montserrat-font"
            >
              <button
                type="button"
                aria-expanded={isThisOneOpen}
                onClick={() => toggleFAQ(faq.question)}
                className="w-full flex justify-between items-center py-4 text-left hover:bg-gray-50 dark:hover:bg-[#1d1d26] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] rounded"
              >
                <span
                  className={`text-xl max-sm:text-sm font-semibold ${
                    isThisOneOpen ? "text-[#8a1dff] dark:text-[#b388ff]" : "text-gray-900 dark:text-[#f4f4f6]"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="text-2xl text-[#8a1dff] dark:text-[#b388ff] ml-4"
                >
                  {isThisOneOpen ? "-" : "+"}
                </span>
              </button>

              {isThisOneOpen && (
                <div className="pb-6 text-gray-800 dark:text-[#e6e6ec] montserrat-font">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQPricing;
