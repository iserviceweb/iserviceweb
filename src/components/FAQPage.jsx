import { useState } from "react";
import { Link } from "react-router-dom";

const FAQ_Answers = [
  {
    title: "About iServiceWeb",
    questions: [
      {
        question: "What is iServiceWeb?",
        answer: (
          <>
            iServiceWeb is a web services and maintenance focused provider that
            helps individuals and small businesses keep their websites reliable,
            secure, and up to date. While building websites is part of what we
            do, our primary focus is ongoing maintenance, technical support, and
            performance improvements after launch.
            <br />
            <br />
            Many platforms make it easy to create a website, but keeping it
            functional, secure, and optimized over time requires ongoing
            attention. We handle updates, troubleshooting, backend optimization,
            and technical upkeep so clients are not left managing issues on
            their own.
          </>
        ),
      },
      {
        question: "What services do you offer?",
        answer: (
          <>
            We provide website maintenance, technical support, and ongoing
            improvements for existing websites. Our core services include
            updates, troubleshooting, performance optimization, backend
            configuration, domain and email setup guidance, and long term
            technical upkeep.
            <br />
            <br />
            While many platforms make it easy to create a website, keeping it
            secure, functional, and up to date requires ongoing attention. We
            also build websites when needed, but our primary focus is
            maintaining and supporting websites after launch so clients are not
            left managing issues on their own.
          </>
        ),
      },
      {
        question: "How do you keep my website running efficiently?",
        answer: (
          <>
            We keep your website reliable, fast, and secure through ongoing
            maintenance and technical oversight. This includes applying updates,
            monitoring performance, troubleshooting issues, optimizing backend
            processes, and managing integrations so everything continues to work
            smoothly.
            <br />
            <br />
            Our proactive approach prevents downtime, slow performance, and
            other issues that could affect visitors or your business operations,
            ensuring your site always runs efficiently.
          </>
        ),
      },
      {
        question: "How do you ensure my website reflects my brand?",
        answer: (
          <>
            We align your website’s design, content, and features with your
            brand identity to create a consistent and recognizable online
            presence. This includes matching visual elements, tone, and
            messaging to your brand guidelines, and maintaining that consistency
            through ongoing updates and maintenance.
            <br />
            <br />
            By managing both the technical setup and regular upkeep, we make
            sure your website continues to represent your brand accurately as it
            evolves over time.
          </>
        ),
      },
      {
        question: "How does iServiceWeb ensure a user-friendly interface?",
        answer: (
          <>
            We focus on keeping websites easy to use, consistent, and reliable
            over time. User friendly interfaces are achieved through clear
            layouts, intuitive navigation, responsive behavior across devices,
            and ongoing adjustments as content or requirements change.
            <br />
            <br />
            Rather than treating usability as a one time design task, we
            maintain and refine the interface through updates, performance
            improvements, and troubleshooting to ensure the site continues to
            work smoothly for real users.
          </>
        ),
      },
      {
        question:
          "How do you keep websites running smoothly behind the scenes?",
        answer: (
          <>
            We ensure websites stay reliable, fast, and secure through ongoing
            maintenance and technical oversight. This includes applying updates,
            monitoring performance, troubleshooting issues, optimizing backend
            processes, and managing integrations so everything continues to work
            as intended.
            <br />
            <br />
            Rather than addressing problems only when they arise, we proactively
            maintain sites to prevent downtime, slow performance, and other
            issues that could affect visitors or business operations.
          </>
        ),
      },
    ],
  },
  {
    title: "Website Services",
    questions: [
      {
        question: "Are hosting and domain services included in the pricing?",
        answer:
          "Hosting and domain services are not included in maintenance or website build pricing. Clients are responsible for securing their own hosting and domain. Assistance with setup is available at standard hourly rates.",
      },
      {
        question: "Can iServiceWeb help with website updates?",
        answer: (
          <>
            Yes. Website updates are a core part of what we do. We handle
            content updates, design adjustments, technical changes, performance
            improvements, and platform related updates to keep your site
            accurate, functional, and aligned with your goals.
            <br />
            <br />
            Updates are completed within the scope of your plan, with care taken
            to preserve design consistency, responsiveness, and site stability.
            For larger or out of scope changes, we clearly outline options
            before any work begins.
          </>
        ),
      },
      {
        question: "What services are included in domain transfers?",
        answer: (
          <>
            We guide you through transferring or connecting your domain and
            handle the technical setup to ensure it works correctly with your
            website. This includes configuring DNS records, connecting the
            domain to hosting, and assisting with professional email setup when
            applicable.
            <br />
            <br />
            Domain registration, renewal fees, and third party services are paid
            for directly by the client. We do not resell domains or hosting, but
            we manage the setup and configuration on your behalf to ensure
            everything is set up correctly.
          </>
        ),
      },
      {
        question: "How does iServiceWeb handle website creation?",
        answer: (
          <>
            We approach website creation as a structured process, not a one off
            build. Each project starts with understanding your goals, audience,
            and requirements. From there, we design and develop a custom website
            focused on usability, performance, and long term maintainability.
            <br />
            <br />
            Websites are built to be responsive, scalable, and aligned with your
            business needs, with careful attention to structure, content flow,
            and technical foundations. You are involved at key stages to ensure
            clarity and alignment before launch.
          </>
        ),
      },
      {
        question: "What should I do if I encounter issues with my website?",
        answer: (
          <>
            If you encounter an issue with your website, contact iServiceWeb
            through the designated support or contact channel associated with
            your plan. We will assess the issue, identify the cause, and provide
            guidance or resolution within the scope of your services.
            <br />
            <br />
            For active clients on maintenance or support plans, issues are
            addressed directly. For others, we will review the situation and
            outline next steps before any work begins so expectations are clear.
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
        question: "How can I get a price estimate for a custom website build?",
        answer: (
          <>
            Pricing for custom websites depends on your specific requirements.
            To receive a personalized quote, fill out our{" "}
            <a href="#/connect" className="text-[#8A1DFF] hover:underline">
              service request form{" "}
            </a>
            with details about your project. Our team will review your goals,
            project scope, timeline, and any existing assets before recommending
            the most appropriate estimate.
            <br />
            <br />
            Once we understand your needs, we provide a clear recommendation and
            outline the expected costs before any work begins.
          </>
        ),
      },
    ],
  },
  {
    title: "Refund Policy",
    questions: [
      {
        question: "What is iServiceWeb's Refund Policy?",
        answer: (
          <>
            New subscriptions are eligible for a full refund within 7 days of
            purchase, provided no substantial work has begun. Once service
            activity starts, all payments are non refundable. For full details,
            see our{" "}
            <Link
              to="/terms"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              Terms and Service
            </Link>{" "}
            <br />
            <br />
            We offer a limited refund window for new subscriptions.
            <br />
            <br />
            If you subscribe to one of our services and change your mind, you
            may request a full refund within 7 days of the original purchase
            date, provided that no substantial work has begun.
            <br />
            <br />
            After the 7 day period, all subscription payments are non refundable.
            Cancellations made after this window will stop future billing but
            will not result in a refund for charges already processed.
            <br />
            <br />
            All subscription management, including cancellations and payment
            updates, is handled securely through the Stripe customer portal
            using the email address associated with your purchase.
            <br />
            <br />
            To request a refund within the eligible window, contact us at{" "}
            <a
              href="mailto:contact@iserviceweb.io"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              contact@iserviceweb.io
            </a>{" "}
            refunds, when approved, are issued to the original payment method
            and processed according to Stripe’s billing timelines.
            <br />
            <br />
            We reserve the right to deny refund requests that fall outside of
            this policy or where services have already been delivered.{" "}
            <Link
              to="/terms"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              Terms and Service
            </Link>{" "}
            page.
          </>
        ),
      },
    ],
  },
  {
    title: "Billing & Subscription Management",
    questions: [
      {
        question: "How can I manage my subscription, payment method, or plan?",
        answer: (
          <>
            All subscription management is handled securely through the Stripe
            customer portal. Customers can log in with the email used at
            purchase to:
            <ul className="list-disc list-inside mt-2">
              <li>Update their payment method</li>
              <li>Upgrade or downgrade their plan</li>
              <li>Cancel their subscription</li>
            </ul>
            Access the portal here:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "How do I upgrade or downgrade my plan?",
        answer: (
          <>
            All plan changes are handled through the Stripe customer portal. Log
            in with the email used at purchase to upgrade, downgrade, or change
            your billing frequency.{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "Can I switch from monthly to yearly billing?",
        answer: (
          <>
            Yes. You can switch your subscription from monthly to yearly via the
            Stripe portal. Yearly plans include a $50 savings compared to
            monthly billing. Log in with the email used at purchase:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "How do I update my credit card or payment method?",
        answer: (
          <>
            Payment updates are self-service through the Stripe portal. Log in
            using your purchase email to update your card or billing information
            securely.{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "Can I cancel my subscription?",
        answer: (
          <>
            Yes. Cancellation is handled entirely through the Stripe portal. You
            can cancel at any time, and the subscription will remain active
            until the end of the current billing period. Log in with your
            purchase email:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
    ],
  },
  {
    title: "Contact",
    questions: [
      {
        question: "How do I choose a plan",
        answer: (
          <>
            <p>Choosing a plan is simple:</p>
            <br />
            <ol
              className=""
              style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}
            >
              <li>
                Review the options on our Pricing page, which outline the
                Essential, Standard, and Premium plans.
              </li>
              <li>
                Consider your current website needs and the level of ongoing
                maintenance, updates, and support you require.
              </li>
              <li>
                Select the plan that best matches your goals and submit your
                choice through the contact form.
              </li>
              <li>
                Once submitted, we’ll follow up to confirm the plan and discuss
                any additional details to ensure it meets your needs.
              </li>
            </ol>
            <br />
            All plans include ongoing technical support and maintenance, so you
            can focus on your business while we keep your website running
            smoothly.
          </>
        ),
      },
      {
        question: "How to book a Free Consultation",
        answer: (
          <>
            Booking a free consultation is simple. You can schedule it directly
            through our{" "}
            <a href="#/connect" className="text-[#8A1DFF] hover:underline">
              contact form{" "}
            </a>
            and selecting “Free Consultation” from the service dropdown. Once we
            receive your request, we’ll follow up to confirm a time and gather
            any details needed to make the session productive.
            <br />
            <br />
            During the consultation, we discuss your goals, review your current
            website or project needs, and provide guidance or recommendations
            tailored to your business.
          </>
        ),
      },
      {
        question: "How can I contact iServiceWeb with a question?",
        answer: (
          <>
            "To ask a general question, click the{" "}
            <a href="#/connect" className="text-[#8A1DFF] hover:underline">
              Contact Us{" "}
            </a>{" "}
            button on the website, then select “General Question” from the
            service dropdown. Once your message is submitted, we’ll respond
            promptly to address your inquiry or provide guidance as needed.",
          </>
        ),
      },
    ],
  },
];

function FAQPage() {
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleFAQ = (questionText) => {
    // 2. Logic: If clicking the same one, close it. Otherwise, open the new one.
    setExpandedQuestion((prev) =>
      prev === questionText ? null : questionText
    );
  };

  return (
    <>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-4xl py-20 sm:py-20 lg:py-44 px-6 pt-12 lg:px-2 ">
        <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Everything you need to know.
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Find answers to common questions about our maintenance plans, web
            development process, and how we keep your site secure. Can't find
            what you're looking for?{" "}
            <a
              href="#/connect"
              className="text-[#8a1dff] underline hover:underline focus:underline font-medium"
            >
              Reach out to us directly.
            </a>{" "}
          </p>
        </div>
        <div className="mt-12 ">
          {FAQ_Answers.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                {section.title}
              </h2>
              <hr className="mb-6" />
              <ul>
                {section.questions.map((faq, faqIndex) => {
                  // 3. Create a helper boolean for clarity
                  const isOpen = expandedQuestion === faq.question;

                  return (
                    <li
                      key={faqIndex}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <div className="flex flex-wrap items-center justify-between montserrat-font">
                        <button
                          onClick={() => toggleFAQ(faq.question)}
                          className={`w-full flex justify-between items-center py-5 text-left transition-colors ${
                            isOpen ? "text-[#6A1FCC]" : "text-gray-900"
                          } hover:bg-gray-50 focus:outline-none`}
                        >
                          <span className="font-semibold text-lg max-sm:text-sm">
                            {faq.question}
                          </span>
                          <span className="text-2xl ml-4">
                            {isOpen ? "-" : "+"}
                          </span>
                        </button>

                        {/* 4. The Answer Section */}
                        {isOpen && (
                          <div className="w-full pb-6 text-gray-700 montserrat-font leading-relaxed animate-fadeIn">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default FAQPage;
