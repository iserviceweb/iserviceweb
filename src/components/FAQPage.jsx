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
        answer:
          "Absolutely! We specialize in updating existing websites, ensuring that they remain current and functional. Our team ensures design integrity and responsiveness across all devices.",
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
        answer:
          "We develop custom websites from scratch, starting from the concept phase and turning your ideas into reality. Our designs are responsive and user-friendly, and we implement interactive features to engage your audience effectively.",
      },
      {
        question: "What should I do if I encounter issues with my website?",
        answer:
          "If you encounter website issues, our troubleshooting experts are here to help. We diagnose and resolve issues promptly, enhancing your website's performance and security. We also collaborate with in-house engineers to ensure seamless solutions.",
      },
      {
        question: "Can I get expert consultation for my website strategies?",
        answer:
          "Certainly! We provide expert advice on website strategies tailored to your specific objectives. We work closely with you to assess your unique needs and recommend solutions to help you achieve your goals.",
      },
      {
        question: "How does iServiceWeb provide client support?",
        answer:
          "We maintain open communication channels with our clients and address their queries and concerns promptly. Our dedicated client support team is here to assist you and foster client-centric relationships.",
      },
      {
        question: "How can I get a price estimate for the services I need?",
        answer: (
          <>
            To get an accurate price estimate, start by scheduling a free
            consultation or submitting a request through our{" "}
            <a href="/connect" className="text-[#8A1DFF] hover:underline">
              contact form
            </a>
            . We review your goals, project scope, timeline, and any existing
            assets before recommending the most appropriate plan.
            <br />
            <br />
            Pricing is based on the level of work required, features needed, and
            ongoing support. Once we understand your needs, we provide a clear
            recommendation and outline the expected costs before any work
            begins.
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
            At iServiceWeb, we are committed to providing you with high-quality
            services. If you ever find yourself dissatisfied with our services
            or have concerns about the quality of work performed, you may
            request a refund. We offer partial refunds, determined case-by-case,
            for services that do not meet your expectations.
            <br />
            <br />
            To be eligible for a partial refund, you must:
            <ul className="list-disc ml-6">
              <li>
                Contact iServiceWeb within seven days of service completion.
              </li>
              <li>
                Clearly outline your concerns and reasons for requesting a
                refund.
              </li>
              <li>
                Provide any necessary documentation or evidence to support your
                claim.
              </li>
            </ul>
            <br />
            Once we receive your refund request, we will review it thoroughly.
            We may ask for additional information or clarification if necessary.
            Our team will assess the work completed and determine the
            appropriate refund amount, considering the portion of the service
            already completed and any applicable fees or costs.
            <br />
            <br />
            We believe in open and transparent communication. We encourage you
            to communicate any concerns or issues with our services promptly.
            Many issues can be resolved through discussion and adjustments.
            <br />
            <br />
            If you wish to request a refund or discuss any concerns related to
            our services, please get in touch with us at:
            <br />
            <br />
            Email:{" "}
            <a
              href="mailto:contact@iserviceweb.io"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              contact@iserviceweb.io
            </a>
            <br />
            <br />
            iServiceWeb reserves the right to modify or update this refund
            policy at any time. Changes will be effective immediately upon
            posting on our website. It is your responsibility to review this
            policy periodically for updates. For more detailed information,
            including specific terms and conditions, please refer to our{" "}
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
                Starter, Standard, and Premium plans.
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
        question: "How can I contact iServiceWeb with a question?",
        answer: (
          <>
            "To ask a general question, click the{" "}
            <a href="/connect" className="text-[#8A1DFF] hover:underline">
              Contact Us{" "}
            </a>{" "}
            button on the website, then select “General Question” from the
            service dropdown. Once your message is submitted, we’ll respond
            promptly to address your inquiry or provide guidance as needed.",
          </>
        ),
      },
      {
        question: "How to book a Free Consultation",
        answer: (
          <>
            Booking a free consultation is simple. You can schedule it directly
            through our{" "}
            <a href="/connect" className="text-[#8A1DFF] hover:underline">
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
    ],
  },
];

function FAQPage() {
  const [expandedIndex, setExpandedIndex] = useState(-1);

  const toggleFAQ = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(-1);
    } else {
      setExpandedIndex(index);
    }
  };
  

  return (
    <>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-4xl py-20 sm:py-20 lg:py-44 px-6 pt-12 lg:px-2 ">
        <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Welcome to iServiceWeb FAQ
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Explore our FAQ page to find answers to commonly asked questions
            about iServiceWeb. Discover essential information about our
            services, mission, and more. If you have inquiries about web
            development, digital solutions, or any aspect of our business,
            you'll likely find the answers here. We're here to help you navigate
            the world of iServiceWeb with ease.
          </p>
        </div>
        <div>
          {FAQ_Answers.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-8">
              <h2 className="text-xl font-semibold mb-4">{section.title}</h2>
              <hr />
              <ul>
                {section.questions.map((faq, faqIndex) => (
                  <li
                    key={faqIndex}
                    className={`mb-4 max-sm:text-sm  flex justify-between items-center ${
                      expandedIndex === faqIndex
                        ? " flex justify-between flex-wrap items-center "
                        : ""
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(faqIndex)}
                      className={` mt-6 montserrat-font ${
                        expandedIndex === faqIndex
                          ? "text-[#6A1FCC]"
                          : "text-[#8A1DFF]"
                      } rounded-full px-4 py-2 font-semibold hover:bg-gray-200 focus:outline-none`}
                    >
                      {faq.question}
                    </button>
                    <span
                      className={`text-2xl montserrat-font  ${
                        expandedIndex === faqIndex
                          ? "text-[#6A1FCC]"
                          : "text-[#8A1DFF]"
                      }`}
                    >
                      {expandedIndex === faqIndex ? "-" : "+"}
                    </span>
                    {expandedIndex === faqIndex && (
                      <div className="mt-2 text-gray-800 montserrat-font">
                        {faq.answer}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default FAQPage;
