// PricingFAQComponent.js

import React, { useState } from "react";


const PricingFAQs = [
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
];

const FAQPricing = () => {
  const [expandedIndex, setExpandedIndex] = useState(-1);

  const toggleFAQ = (faqIndex) => {
    setExpandedIndex((prevIndex) => (prevIndex === faqIndex ? -1 : faqIndex));
  };

  return (
    <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-4xl py-20 px-8 max-sm:py-6">
      <div>
        <h1 className="text-center py-10  tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem] ">
          Frequently Asked Questions about Pricing
          <hr className="mt-4" />
        </h1>
        {PricingFAQs.map((faq, faqIndex) => (
          <div key={faqIndex} className="mb-8 ">
            <h2 className="text-xl max-sm:text-sm max-sm:text-left font-semibold mb-4">
              {faq.question}
            </h2>
            <hr />
            <div
              className={`mb-4 max-sm:text-sm flex justify-between items-center ${
                expandedIndex === faqIndex
                  ? " flex justify-between flex-wrap items-center "
                  : ""
              }`}
            >
              <button
                onClick={() => toggleFAQ(faqIndex)}
                className={` mt-6 montserrat-font  ${
                  expandedIndex === faqIndex
                    ? "text-indigo-600 "
                    : "text-[#8a1dff]"
                } max-sm:text-sm rounded-full px-4 max-sm:px-2  py-2 font-semibold hover:bg-gray-100 focus:outline-none`}
              >
                {faq.question}
              </button>
              <span
                className={`text-2xl montserrat-font  ${
                  expandedIndex === faqIndex
                    ? "text-indigo-600"
                    : "text-[#8a1dff]"
                }`}
              >
                {expandedIndex === faqIndex ? "-" : "+"}
              </span>
              {expandedIndex === faqIndex && (
                <div className="mt-2 text-gray-800 montserrat-font">
                  {faq.answer}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQPricing;
