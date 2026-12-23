
import { useState } from "react";
import { Link } from "react-router-dom";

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
              Review the Essential, Standard, and Premium options on our{" "}
              <Link className="text-[#8A1DFF] dark:text-[#b388ff] hover:underline" to="/pricing">
                Pricing page
              </Link>
              .
            </li>
            <li>
              Compare the included update hours, support response, and plan
              limits with your website needs.
            </li>
            <li>
              Choose monthly or yearly billing and subscribe through the plan
              card.
            </li>
            <li>
              If your needs go beyond a maintenance plan, contact us to scope a
              separate project.
            </li>
          </ol>
          <br />
          Included services and response times differ by plan. Review the{" "}
          <Link
            to="/service-scope"
            className="text-[#8A1DFF] dark:text-[#b388ff] hover:underline"
          >
            service scope
          </Link>{" "}
          for full details and exclusions.
        </>
      ),
    },
    {
      question: "How can I contact iServiceWeb with a question?",
      answer: (
        <>
          To ask a general question, select “General Question” from the service
          dropdown. Once your message is submitted, we’ll respond promptly to
          address your inquiry or provide guidance as needed.
        </>
      ),
    },
    {
      question: "How to book a Free Consultation",
      answer: (
        <>
          Booking a free consultation is simple. You can schedule it directly
          through this form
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
const [expandedQuestion, setExpandedQuestion] = useState(null);

const toggleFAQ = (question) => {
  setExpandedQuestion((prev) => (prev === question ? null : question));
};

  return (
    <div className="relative isolate overflow-hidden bg-[#FBFCFD] dark:bg-[#121216]  lg:overflow-visible mx-auto  py-20 px-8 max-sm:py-6">
      <hr className="mt-4" />
      <div className="max-w-4xl mx-auto py-10 ">
        <h1 className="text-center pb-10 tracking-tighter max-sm:text-[1.5rem] font-normal text-gray-900 dark:text-[#f4f4f6] lg:text-4xl md:text-3xl sm:text-[2rem] ">
          Frequently Asked Questions
        </h1>
        {ConnectFAQs.map((faq) => {
          const isOpen = expandedQuestion === faq.question;

          return (
            <div key={faq.question} className="mb-4 border-b border-gray-200 dark:border-[#2b2b38] montserrat-font">
              {/* Unified button for the whole header row */}
              <button
                onClick={() => toggleFAQ(faq.question)}
                className="w-full flex justify-between items-center py-5 text-left focus:outline-none hover:bg-gray-50 dark:hover:bg-[#1d1d26] transition-colors"
              >
                <span
                  className={`text-xl max-sm:text-sm font-semibold ${
                    isOpen ? "text-[#6A1FCC] dark:text-[#c9a6ff]" : "text-gray-900 dark:text-[#f4f4f6]"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`text-2xl ${
                    isOpen ? "text-[#6A1FCC] dark:text-[#c9a6ff]" : "text-[#8A1DFF] dark:text-[#b388ff]"
                  }`}
                >
                  {isOpen ? "-" : "+"}
                </span>
              </button>

              {/* The Answer Section */}
              {isOpen && (
                <div className="pb-8 text-gray-800 dark:text-[#e6e6ec] montserrat-font animate-fadeIn leading-relaxed">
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

export default FAQConnect;