import React, { useState } from "react";
import { Link } from "react-router-dom";

const FAQ_Answers = [
  {
    title: "About iServiceWeb",
    questions: [
      {
        question: "What is iServiceWeb?",
        answer:
          "iServiceWeb is your one-stop destination for top-notch web development and digital solutions. At iServiceWeb, we're passionate about innovation and committed to excellence in the digital realm. Our mission is to empower individuals and businesses to succeed in the ever-evolving online landscape. Whether you need website updates, domain and email solutions, troubleshooting, expert consultation, or dedicated client support, iServiceWeb has got you covered. Explore our range of services and let us help you confidently navigate the digital world. Your success is our priority, and we're excited to be part of your digital journey.",
      },
      {
        question: "What services do you offer?",
        answer:
          "We offer a range of services including user-friendly interface design, efficient backend optimization, enhanced operations streamlining, branding-centric approach, website updates, domain transfers, website creation, troubleshooting, consultation, client support, and 1-on-1 web development tutoring.",
      },
      {
        question: "How does iServiceWeb ensure a user-friendly interface?",
        answer:
          "Our design experts focus on creating visually appealing and intuitive interfaces that prioritize the user experience. We design interfaces that are easy to navigate and interact with, ensuring a seamless and enjoyable user experience.",
      },
      {
        question: "What is backend optimization, and why is it important?",
        answer:
          "Backend optimization involves improving the performance, scalability, and security of the core systems of your web application. It's essential because an optimized backend ensures that your website or app runs smoothly, handles high traffic loads, and keeps your data secure.",
      },
      {
        question: "What does 'enhanced operations streamlining' mean?",
        answer:
          "Enhanced operations streamlining refers to our expertise in making your operational processes more efficient and cost-effective. We optimize workflows and processes to improve productivity and reduce operational costs, ultimately helping your business run more smoothly.",
      },
      {
        question: "How does iServiceWeb approach branding ?",
        answer:
          "We take a branding-centric approach to web development, ensuring that your online presence aligns with your brand identity. We create designs and features that are consistent with your brand, helping you maintain a recognizable and cohesive presence online.",
      },
    ],
  },
  {
    title: "Website Services",
    questions: [
      {
        question: "Are hosting and domain services included in the pricing?",
        answer:
          "No, our pricing for web development services does not include hosting and domain services. Clients are responsible for securing their own hosting and domain. If assistance is needed in setting up a domain, standard rates will apply along with the hours spent on the service. For more details, please refer to our pricing page or contact our team for personalized assistance.",
      },
      {
        question: "Can iServiceWeb help with website updates?",
        answer:
          "Absolutely! We specialize in updating existing websites, ensuring that they remain current and functional. Our team ensures design integrity and responsiveness across all devices.",
      },
      {
        question: "What services are included in domain transfers?",
        answer:
          "Our domain transfer services include connecting new domain names to your websites, setting up professional email addresses associated with those domains, and providing guidance on domain configurations.",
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
        question: "How can I receive 1-on-1 web development tutoring?",
        answer:
          "Yes, we offer 1-on-1 web development tutoring sessions. If you're looking to enhance your web development skills, our personalized tutoring allows you to learn directly from experts in the field.",
      },
      {
        question: "How can I get a price estimate for the services I need?",
        answer:
          "We offer subscription-based plans that are affordable to everyone. Choose from our Starter, Standard, and Premium plans. After the initial signup fee, we charge a reasonable monthly maintenance fee. Our team will work with you to create a custom website or update your current website, starting from the concept phase and turning your ideas into reality. Our designs are responsive and user-friendly, and we implement interactive features to engage your audience effectively.",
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
              href="mailto:contact@iservicewebsites.com"
              className="text-[#0089f9] hover:underline decoration-sky-500"
            >
              contact@iservicewebsites.com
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
              className="text-[#0089f9] hover:underline  decoration-sky-500"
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
        question: "How does the versatile form work?",
        answer:
          "Our versatile form serves multiple purposes, providing a seamless experience for different requests. Simply choose your options through our service options drop-down and fill out the necessary information. One of our team members will get back to you as soon as possible.",
      },
      {
        question: "How to choose our plan",
        answer:
          "Fill out the form to initiate your project plan. Choose from our affordable subscription-based plans, including Starter, Standard, and Premium. After the initial signup fee, we charge a reasonable monthly maintenance fee.",
      },
      {
        question: "How to ask a General Question",
        answer:
          "Have a specific inquiry or need general information? Use the form to ask your question, and our team will provide you with the necessary details.",
      },
      {
        question: "How to book a Free Consultation",
        answer:
          "Interested in discussing your project with one of our developers? Schedule a free consultation through the form service option, and our experts will guide you in getting started.",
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
                          ? "text-indigo-600 "
                          : "text-[#0089f9]"
                      } rounded-full px-4 py-2 font-semibold hover:bg-gray-100 focus:outline-none`}
                    >
                      {faq.question}
                    </button>
                    <span
                      className={`text-2xl montserrat-font  ${
                        expandedIndex === faqIndex
                          ? "text-indigo-600"
                          : "text-[#0089f9]"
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
