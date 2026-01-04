// PricingFAQComponent.js

import React, { useState } from "react";

  const ConnectFAQs = [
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
              Review the options on our
              <a className="text-[#8A1DFF] hover:underline" href="#/pricing"> Pricing page</a>, which outline the Starter,
              Standard, and Premium plans.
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
          To ask a general question, select “General Question” from the service
          dropdown. Once your message is submitted, we’ll respond promptly to
          address your inquiry or provide guidance as needed.",
        </>
      ),
    },
    {
      question: "How to book a Free Consultation",
      answer: (
        <>
          Booking a free consultation is simple. You can schedule it directly
          through{" "}
          <a href="#/connect" className="text-[#8A1DFF] hover:underline">
            this form{" "}
          </a>
          and selecting “Free Consultation” from the service dropdown. Once we
          receive your request, we’ll follow up to confirm a time and gather any
          details needed to make the session productive.
          <br />
          <br />
          During the consultation, we discuss your goals, review your current
          website or project needs, and provide guidance or recommendations
          tailored to your business.
        </>
      ),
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
                    ? "text-[#6A1FCC]"
                    : "text-[#8A1DFF]"
                } max-sm:text-sm rounded-full px-4 max-sm:px-2  py-2 font-semibold hover:bg-gray-200 focus:outline-none`}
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
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQConnect;