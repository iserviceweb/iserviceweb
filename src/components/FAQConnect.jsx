// PricingFAQComponent.js

import React, { useState } from "react";

  const ConnectFAQs = [
    {
      question: "How does the versatile form work?",
      answer:
        "Our versatile form serves multiple purposes, providing a seamless experience for different requests. Simply choose your options through our service options drop-down and fill out the necessary information. One of our team members will get back to you as soon as possible.",
    },
    // {
    //   question: "How to choose our plan",
    //   answer:
    //     "Fill out the form to initiate your project plan. Choose from our affordable subscription-based plans, including Starter, Standard, and Premium. After the initial signup fee, we charge a reasonable monthly maintenance fee.",
    // },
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
  ];

const FAQConnect = () => {
  const [expandedIndex, setExpandedIndex] = useState(-1);

  const toggleFAQ = (faqIndex) => {
    setExpandedIndex((prevIndex) => (prevIndex === faqIndex ? -1 : faqIndex));
  };

  return (
    <div className="relative isolate overflow-hidden bg-[#FBFCFD]  lg:overflow-visible mx-auto  py-20 px-8 max-sm:py-6">
      {/* <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
        <div
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div> */}
      {/* <div
        className="absolute mt-20 inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-50 max-sm:-top-5 sm:-z-1"
        aria-hidden="true"
      >
        <div
          className="relative  left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#36ce82] to-[#3AB6FF] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div> */}

      <hr className="mt-4" />
      <div className="max-w-4xl mx-auto py-10 ">
        <h1 className="text-center pb-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 lg:text-4xl md:text-3xl sm:text-[2rem] ">
          Frequently Asked Questions
        </h1>
        {ConnectFAQs.map((faq, faqIndex) => (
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

export default FAQConnect;