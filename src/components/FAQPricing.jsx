// PricingFAQComponent.js

import { useState } from "react";


const PricingFAQs = [
  {
    question: "Are hosting and domain services included in the pricing?",
    answer:
      "Hosting and domain services are not included in maintenance or website build pricing. Clients are responsible for securing their own hosting and domain. Assistance with setup is available at standard hourly rates.",
  },
  {
    question: "Can iServiceWeb help with website updates?",
    answer: (
      <>
        Yes. Website updates are a core part of what we do. We handle content
        updates, design adjustments, technical changes, performance
        improvements, and platform related updates to keep your site accurate,
        functional, and aligned with your goals.
        <br />
        <br />
        Updates are completed within the scope of your plan, with care taken to
        preserve design consistency, responsiveness, and site stability. For
        larger or out of scope changes, we clearly outline options before any
        work begins.
      </>
    ),
  },
  {
    question: "What services are included in domain transfers?",
    answer: (
      <>
        We guide you through transferring or connecting your domain and handle
        the technical setup to ensure it works correctly with your website. This
        includes configuring DNS records, connecting the domain to hosting, and
        assisting with professional email setup when applicable.
        <br />
        <br />
        Domain registration, renewal fees, and third party services are paid for
        directly by the client. We do not resell domains or hosting, but we
        manage the setup and configuration on your behalf to ensure everything
        is set up correctly.
      </>
    ),
  },
  {
    question: "How does iServiceWeb handle custom website builds?",
    answer: (
      <>
        We approach custom website builds as a structured process, not a one off
        build. Each project starts with understanding your goals, audience, and
        requirements. From there, we design and develop a custom website focused
        on usability, performance, and long term maintainability.
        <br />
        <br />
        Websites are built to be responsive, scalable, and aligned with your
        business needs, with careful attention to structure, content flow, and
        technical foundations. You are involved at key stages to ensure clarity
        and alignment before launch.
      </>
    ),
  },
  {
    question: "What should I do if I encounter issues with my website?",
    answer: (
      <>
        If you encounter an issue with your website, contact iServiceWeb through
        the designated support or contact channel associated with your plan. We
        will assess the issue, identify the cause, and provide guidance or
        resolution within the scope of your services.
        <br />
        <br />
        For active clients on maintenance or support plans, issues are addressed
        directly. For others, we will review the situation and outline next
        steps before any work begins so expectations are clear.
      </>
    ),
  },
  {
    question: "Can I get expert consultation for my website strategies?",
    answer:
      "Yes. We offer expert consultation focused on strategy, structure, and performance. This includes guidance on website architecture, user experience, technical direction, and alignment with your business goals. Consultations are practical and recommendation driven, not generic advice, and are scoped based on your needs and selected services.",
  },
  {
    question: "What level of support is included with my plan?",
    answer:
      "Support is tailored to the plan you choose. All plans include reliable communication, timely assistance for website related issues, and guidance within the scope of your selected services. Higher tier plans may include ongoing updates, priority support, and proactive maintenance. Specific support details are outlined clearly during onboarding so you know exactly what is included.",
  },
  {
    question: "How can I get a price estimate for the services I need?",
    answer: (
      <>
        To get an accurate price estimate, start by scheduling a free
        consultation or submitting a request through our{" "}
        <a href="#/connect" className="text-[#8A1DFF] hover:underline">
          contact form
        </a>
        . We review your goals, project scope, timeline, and any existing assets
        before recommending the most appropriate plan.
        <br />
        <br />
        Pricing is based on the level of work required, features needed, and
        ongoing support. Once we understand your needs, we provide a clear
        recommendation and outline the expected costs before any work begins.
      </>
    ),
  },
  {
    question: "How does subscribing to a maintenance plan work?",
    answer: (
      <>
        When you subscribe to a maintenance plan, your payment is processed
        securely through Stripe. Your subscription begins immediately and
        includes initial setup and onboarding. Billing occurs on a recurring
        monthly or annual basis, depending on the plan you select. You may
        cancel your subscription at any time through the Stripe customer portal,
        which will stop future billing. Refunds are subject to our refund
        policy.
      </>
    ),
  },
  {
    question: "When does work begin after I subscribe?",
    answer: (
      <>
        Work begins after your initial onboarding and any required setup or
        kickoff call is completed. Once service activity starts, payments are
        non-refundable as outlined in our refund policy.
      </>
    ),
  },
];

const FAQPricing = () => {
  // This state tracks which question is currently open
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleFAQ = (question) => {
    // If the clicked question is already open, close it (set to null).
    // Otherwise, set it as the new expanded question.
    setExpandedQuestion((prev) => (prev === question ? null : question));
  };

  return (
    <div className="relative isolate overflow-hidden bg-[#FBFCFD] mx-auto max-w-4xl py-20 px-8 max-sm:py-6">
      <div>
        <h1 className="text-center py-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem]">
          Frequently Asked Questions
          <hr className="mt-4" />
        </h1>

        {PricingFAQs.map((faq) => {
          const isThisOneOpen = expandedQuestion === faq.question;

          return (
            <div key={faq.question} className="mb-4 border-b border-gray-200 montserrat-font">
              <button
                onClick={() => toggleFAQ(faq.question)}
                className="w-full flex justify-between items-center py-4 text-left focus:outline-none hover:bg-gray-50 transition-colors"
              >
                <span
                  className={`text-xl max-sm:text-sm font-semibold ${
                    isThisOneOpen ? "text-[#8a1dff]" : "text-gray-900"
                  }`}
                >
                  {faq.question}
                </span>
                <span className="text-2xl text-[#8a1dff] ml-4">
                  {isThisOneOpen ? "-" : "+"}
                </span>
              </button>

              {/* The Answer Section - Only shows if this specific question matches the state */}
              {isThisOneOpen && (
                <div className="pb-6 text-gray-800 montserrat-font animate-fadeIn">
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