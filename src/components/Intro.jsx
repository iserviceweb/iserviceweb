import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

const pageTitles = [
  "Enhance Your Online Presence today.",
  "Let us improve your website.",
  "Website issues? look no further.",
  "Your Trusted Web Services Partner.",
  "Need a website, we got you covered.",
  "Optimize Your Website's Performance.",
  "Your Website, Our Priority.",
  "Maintain Your Website with Ease.",
];

function Intro() {
  const [pageTitle] = useState(
    () => pageTitles[Math.floor(Math.random() * pageTitles.length)],
  );

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);
  return (
    <div className="bg-[#FBFCFD]">
      <div className="relative isolate px-6 pt-12 lg:px-8">
        <div
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        <div className="mx-auto max-w-4xl pt-20 pb-12 sm:pt-20 sm:pb-12 lg:py-44">
          <div className="sm:mb-8 sm:flex sm:justify-center text-center">
            {/* <div className="max-sm:mb-6 relative flex flex-wrap justify-center items-center rounded-lg px-3 py-1 text-xs leading-6 text-white bg-gradient-to-r from-[#8A1DFF] to-[#6A1FCC]">
              
              <p className="montserrat-font font-semibold">
                 Use code {" "}
                <span className="font-semibold text-yellow-400">BEMINE26</span>{" "}
                for 22% off – Limited time offer through
                January 31, 2026{" "}
              </p>
              <Link
                to="/pricing"
                className="font-normal text-yellow-400 max-sm:ml-0 ml-2 transform hover:scale-105 underline whitespace-nowrap"
              >
                <span
                  className="absolute inset-0 max-sm:mr-0 "
                  aria-hidden="true"
                />
                Book now
              </Link>
            </div> */}
            <div className="max-sm:mb-6 relative flex flex-wrap justify-center items-center gap-x-3 rounded-lg px-3 py-1 text-xs leading-6 text-white bg-gradient-to-r from-[#7C3AED] to-[#4F46E5]">
              <p className="montserrat-font font-semibold">
                Free consultation
              </p>
              <Link
                to="/connect"
                className="whitespace-nowrap font-semibold text-white underline underline-offset-2 transition-transform hover:scale-105"
              >
                <span
                  className="absolute inset-0 max-sm:mr-0"
                  aria-hidden="true"
                />
                Talk to an expert <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-xs leading-6 text-white bg-[#0089f9] transform hover:scale-105 transition-transform ring-1 ring-gray-900/10 hover:ring-gray-900/20 bg-gradient-to-r from-[#3AB6FF] to-black">
              Holiday Special through January 31, 2026. Limited time web
              services promotion!{" "}
              <Link to="/connect" className="font-semibold text-[#b41dff]">
                <span className="absolute inset-0" aria-hidden="true" />
                Book now <span aria-hidden="true">&rarr;</span>
              </Link>
            </div> */}
          </div>
          <div className="text-center ">
            <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
              {pageTitle}
            </h1>
            <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
              Stop worrying about updates, security, and technical glitches. At
              iServiceWeb, we build, maintain, and optimize your digital
              presence so you can focus on what you do best—running your
              business.
            </p>
            <br></br>
            <p>Expert care for the life of your website.</p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/services"
                className="rounded-md bg-[#8A1DFF] hover:bg-[#6A1FCC] px-3.5 py-2.5 text-sm max-sm:text-[1rem] font-normal text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
              >
                Get started
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium text-[#8a1dff] border border-[#8a1dff] rounded-md px-4 py-2 transition-colors hover:bg-[#8a1dff]/10"
              >
                Learn more
              </Link>

              {/* <Link
                to="/about"
                className="text-sm font-semibold leading-6 text-gray-900 underline-offset-2 underline decoration-[#8A1DFF] hover:decoration-[#6A1FCC]"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link> */}
            </div>
            <div className="mt-7 flex justify-center">
              <Link
                to="/faq"
                className="faq-assistant-cta inline-flex items-center gap-2 rounded-full border border-[#8A1DFF]/40 bg-gradient-to-r from-[#F2E9FF] to-[#E9D5FF] px-5 py-3 text-sm font-semibold text-[#5A00CC] shadow-sm transition-all hover:from-[#E9D5FF] hover:to-[#D9C2FF] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
              >
                <SparklesIcon
                  aria-hidden="true"
                  className="relative z-10 h-4 w-4"
                />
                <span className="relative z-10 font-[system-ui]">
                  Try our FAQ assistant
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-2xl sm:top-[calc(100%-30rem)]"
          aria-hidden="true"
        >
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Intro;