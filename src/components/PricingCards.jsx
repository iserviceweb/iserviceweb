
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { GiOverkill } from "react-icons/gi";
import { GiSamusHelmet } from "react-icons/gi";
import { GiAstronautHelmet } from "react-icons/gi";
import { BsInfoCircleFill } from "react-icons/bs";


function PricingCards({ monthlyPrice }) {
    const [hoverService, setHoverService] = useState(null);
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleClose = () => setHoverService(null);

    // Close when the user scrolls
    window.addEventListener("scroll", handleClose);
    // Close when the user clicks anywhere else
    window.addEventListener("click", (e) => {
      if (!e.target.closest(".info-popup-container")) {
        handleClose();
      }
    });

    return () => {
      window.removeEventListener("scroll", handleClose);
      window.removeEventListener("click", handleClose);
    };
  }, []);
  

  return (
    <>
      <div className="relative isolate overflow-hidden bg-blend-hue">
        <img
          // src="https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src="https://images.unsplash.com/photo-1556220079-4f707a952005?q=10&w=900&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="NYC Vessel Interior"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-90"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        {/* start of card */}
        <div className="hidden md:flex max-2xl:m-10 max-sm:m-auto mx-auto montserrat-font lg:bg-transparent justify-center max-2xl:flex-col xl:flex-row lg:flex-row px-6  py-12 2xl:px-72  gap-6 items-center lg:items-stretch z-10">
          {PRICING_DATA.map((data, index) => (
            <div key={index} className="relative w-full lg:w-1/3 max-w-full">
              <div className="max-w-full p-6 max-sm:p-4 bg-[#FBFCFD] group h-full rounded-2xl lg:hover:-translate-y-6 ease-in duration-300 hover:bg-[#061741] hover:text-[#FBFCFD] border xl:border-none border-[#0B0641]">
                <div className="flex flex-row gap-5 max-sm:gap-3 items-center">
                  <div>{data.iconComponent}</div>
                  <p className="zen-dots-font font-normal sm:text-2xl max-sm:text-[1.2rem] tracking-wide ">
                    <span>{data.name}</span>
                  </p>
                </div>
                <h2 className="flex mt-4 text-[#A9A9AA] text-xl font-semibold tracking-tight ">
                  What You&apos;ll Get
                </h2>
                {data.benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex flex-row gap-2 items-start mt-3 max-sm:mt-4 text-left text-lg max-sm:text-[1rem] leading-8 "
                  >
                    <div className="pt-1 shrink-0 ">
                      <RightIcon />
                    </div>

                    <span className="text-sm">
                      {typeof benefit === "string" ? benefit : benefit.text}
                    </span>
                    {benefit.info && (
                      <BsInfoCircleFill
                        className="ml-auto h-auto w-4 max-sm:w-4 cursor-pointer text-[#8A1DFF] hover:text-[#6A1FCC]"
                        onMouseEnter={() =>
                          setHoverService({
                            name: data.name,
                            info: benefit.info,
                          })
                        }
                        onMouseLeave={() => setHoverService(null)}
                      />
                    )}
                    {hoverService &&
                      hoverService.name === data.name &&
                      index === data.benefits.length - 1 && (
                        <div className="absolute opacity-95 bg-[#F2E9FF] p-2 text-sm rounded shadow-md max-w-xs text-[#1C1C1E] z-10 border-l-2 border-[#8A1DFF]">
                          <p className="font-semibold">{hoverService.name}</p>{" "}
                          {hoverService.info && <div>{hoverService.info}</div>}
                        </div>
                      )}
                  </div>
                ))}

                <div className="border border-dashed border-[#A9A9AA] tracking-widest my-4" />

                <div className="h-36">
                  <div className="bottom-6 left-6 right-6 absolute">
                    <div className=" max-sm:flex-col leading-9 flex justify-center items-center">
                      <div className="flex items-center text-[2.2rem] font-bold mb-1 max-sm:text-[1.75rem]"></div>
                      <div className="flex items-center justify-center text-[3.8rem] font-bold max-sm:text-[2.8rem]">
                        ${monthlyPrice ? data.monthlyPrice : data.yearlyPrice}
                        <p className="ml-2 text-xs font-normal">
                          {" "}
                          /{monthlyPrice ? "month" : "year"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <a
                        href={!monthlyPrice ? data.yearlyUrl : data.monthlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="zen-dots-font max-sm:mt-4  mt-6 flex w-full px-4 py-3 bg-[#F2E9FF] text-[#6A1FCC] group-hover:text-white group-hover:bg-[#8A1DFF] font-semibold text-xl justify-center rounded-md max-xs:text-[1rem] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:text-[1rem]"
                      >
                        Subscribe
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Mobile Carousel */}
        <div className="md:hidden py-12 z-10">
          <div
            className="relative overflow-hidden touch-pan-y"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const startX = touchStartX.current;
              const endX = event.changedTouches[0]?.clientX;
              touchStartX.current = null;
              if (startX === null || endX === undefined) return;

              const distance = startX - endX;
              if (Math.abs(distance) < 40) return;

              setActivePlanIndex((index) =>
                Math.max(
                  0,
                  Math.min(
                    PRICING_DATA.length - 1,
                    index + (distance > 0 ? 1 : -1)
                  )
                )
              );
            }}
          >
            <div
              className="flex w-full transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${activePlanIndex * 100}%)` }}
            >
              {PRICING_DATA.map((data, index) => (
                <div
                  key={index}
                  className="w-full shrink-0 px-4 montserrat-font"
                >
                  <div className="relative w-full ">
                    <div className="max-w-full p-6 max-sm:p-4 bg-[#FBFCFD] group h-full rounded-2xl lg:hover:-translate-y-6 ease-in duration-300 hover:bg-[#061741] hover:text-[#FBFCFD] border xl:border-none border-[#0B0641]">
                      <div className="flex flex-row gap-5 max-sm:gap-3 items-center">
                        <div>{data.iconComponent}</div>
                        <p className="zen-dots-font font-normal sm:text-2xl max-sm:text-[1.2rem] tracking-wide ">
                          <span>{data.name}</span>
                        </p>
                      </div>
                      <h2 className="flex mt-4 text-[#A9A9AA] text-xl font-semibold tracking-tight ">
                        What You&apos;ll Get
                      </h2>
                      {data.benefits.map((benefit, index) => (
                        <div
                          key={index}
                          className="flex flex-row gap-2 items-start mt-3 max-sm:mt-4 text-left text-lg max-sm:text-[1rem] leading-8 "
                        >
                          <div className="pt-1 shrink-0 ">
                            <RightIcon />
                          </div>

                          <span className="text-sm">
                            {typeof benefit === "string"
                              ? benefit
                              : benefit.text}
                          </span>
                          {benefit.info && (
                            <BsInfoCircleFill
                              className="info-popup-container ml-auto h-auto w-4 cursor-pointer text-[#8A1DFF]"
                              onClick={(e) => {
                                e.stopPropagation();
                                setHoverService(
                                  hoverService?.info === benefit.info
                                    ? null
                                    : { name: data.name, info: benefit.info }
                                );
                              }}
                            />
                          )}
                          {hoverService &&
                            hoverService.info === benefit.info && (
                              <div className="info-popup-container absolute left-0 right-0 top-0 opacity-95 bg-[#F2E9FF] p-3 text-sm rounded shadow-lg max-w-xs text-[#1C1C1E] z-[999] border-l-4 border-[#8A1DFF]">
                                <p className="font-bold mb-1">
                                  {hoverService.name}
                                </p>
                                <div>{hoverService.info}</div>
                              </div>
                            )}
                        </div>
                      ))}

                      <div className="border border-dashed border-[#A9A9AA] tracking-widest my-4" />

                      <div className="h-36">
                        <div className="bottom-6 left-6 right-6 absolute">
                          <div className=" max-sm:flex-col leading-9 flex justify-center items-center">
                            <div className="flex items-center text-[2.2rem] font-bold mb-1 max-sm:text-[1.75rem]"></div>
                            <div className="flex items-center justify-center text-[3.8rem] font-bold max-sm:text-[2.8rem]">
                              $
                              {monthlyPrice
                                ? data.monthlyPrice
                                : data.yearlyPrice}
                              <p className="ml-2 text-xs font-normal">
                                {" "}
                                /{monthlyPrice ? "month" : "year"}
                              </p>
                            </div>
                          </div>

                          <div>
                            <a
                              href={
                                !monthlyPrice ? data.yearlyUrl : data.monthlyUrl
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="zen-dots-font max-sm:mt-4 mt-6 flex w-full px-4 py-3 bg-[#F2E9FF] text-[#6A1FCC] group-hover:text-white group-hover:bg-[#8A1DFF] font-semibold text-xl justify-center rounded-md max-xs:text-[1rem] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:text-[1rem]"
                            >
                              Subscribe
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setActivePlanIndex((index) => Math.max(0, index - 1))
              }
              aria-label="Previous pricing plan"
              className="absolute top-[75%] left-6 -translate-y-1/2 text-black bg-slate-300/50 hover:bg-slate-400/70 rounded-full p-1 backdrop-blur-lg shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-8 w-8 max-sm:h-6 max-sm:w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() =>
                setActivePlanIndex((index) =>
                  Math.min(PRICING_DATA.length - 1, index + 1)
                )
              }
              aria-label="Next pricing plan"
              className="absolute top-[75%] right-6 -translate-y-1/2 text-black bg-slate-300/50 hover:bg-slate-400/70 rounded-full p-1 backdrop-blur-lg shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-8 w-8 max-sm:h-6 max-sm:w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {PRICING_DATA.map((data, index) => (
                <button
                  key={data.name}
                  type="button"
                  aria-label={`Go to ${data.name}`}
                  aria-current={activePlanIndex === index ? "true" : undefined}
                  onClick={() => setActivePlanIndex(index)}
                  className={`h-1 rounded-full cursor-pointer transition-all ${
                    activePlanIndex === index
                      ? "w-8 bg-white"
                      : "w-4 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Custom Website Build Button */}
        <div className="relative z-10 mx-6 py-4 mb-10 flex justify-center">
          <Link
            to="/connect"
            className="w-full max-w-xl text-center rounded-2xl bg-[#8a1dff] max-sm:px-4 max-sm:py-4 px-8 py-5 text-xl font-semibold text-white shadow-lg hover:bg-[#6f16cc] transition-all duration-300 montserrat-font max-sm:text-[1rem]"
          >
            Need a Custom Website Built? Get a Quote
          </Link>
        </div>
      </div>
    </>
  );
}


const RightIcon = () => {
  return (
    <svg
      className="fill-current"
      width={14}
      height={14}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10.0001 0.00012207C4.48608 0.00012207 7.62939e-05 4.48612 7.62939e-05 10.0001C7.62939e-05 15.5141 4.48608 20.0001 10.0001 20.0001C15.5141 20.0001 20.0001 15.5141 20.0001 10.0001C20.0001 4.48612 15.5141 0.00012207 10.0001 0.00012207ZM8.00108 14.4131L4.28808 10.7081L5.70008 9.29212L7.99908 11.5871L13.2931 6.29312L14.7071 7.70712L8.00108 14.4131Z" />
    </svg>
  );
};


export const PRICING_DATA = [
  {
    name: "Essential Maintenance",
    iconComponent: <GiOverkill className="h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "Monthly Health Audit",
      "2 Quick-Fix Updates (30 mins each)",
      "Uptime Monitoring (business-hours response)",
      "Mobile & Browser Check",
      "Priority Bug Fixes (up to 30 mins per issue)",
      {
        text: "view details",
        info: (
          <>
            This plan keeps your website stable, secure, and functional. It
            includes 2 quick content or minor updates per month (up to 30
            minutes each), business-hours monitoring, and priority bug fixes (up
            to 30 minutes per issue). It’s a hands-off solution for owners who
            want professional oversight and a safety net without paying for
            full-scale development.
          </>
        ),
      },
    ],
    signUpFee: 100,
    monthlyPrice: 100,
    yearlyPrice: 1150,
    monthlyUrl: "https://buy.stripe.com/eVq6oGfPy6slfELbSC5Ne06",
    yearlyUrl: "https://buy.stripe.com/28EcN4cDm4kd78faOy5Ne07",
  },
  {
    name: "Standard Maintenance",
    iconComponent: <GiSamusHelmet className="h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "Up to 3 hours/month for minor layout, design, or functional updates",
      "Speed & Perf Optimization",
      "Platform & Plugin Updates",
      "Security Hardening",
      "24hr Priority Support",
      {
        text: "view details",
        info: (
          <>
            This plan is for businesses that need regular site improvements.
            With up to 3 hours per month for minor layout, design, or functional
            updates, we can implement small changes or adjustments each month to
            keep your site secure, fast, and consistently improved.
            Business-hours support and proactive maintenance ensure your website
            never feels stagnant.
          </>
        ),
      },
    ],
    signUpFee: 100,
    monthlyPrice: 225,
    yearlyPrice: 2650,
    monthlyUrl: "https://buy.stripe.com/7sY4gy1YIdUN64b5ue5Ne08",
    yearlyUrl: "https://buy.stripe.com/eVq4gyave8AtfEL5ue5Ne09",
  },
  {
    name: "Premium Maintenance",
    iconComponent: <GiAstronautHelmet className=" h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "Up to 8 hours/month for high-priority updates",
      "Same-Day Emergency Support (urgent issues only)",
      "Technical SEO Audits",
      "Monthly Strategy Consultation (30 mins)",
      "Advanced Code Review",
      {
        text: "view details",
        info: (
          <>
            This is our highest level of commitment. Beyond technical updates,
            we act as your digital partners—providing up to 8 hours/month for
            high-priority updates, same-day emergency support for urgent issues,
            and 30-minute monthly strategy consultations. Ongoing technical SEO
            audits and site stability reviews ensure your website scales
            securely and efficiently with your business.
          </>
        ),
      },
    ],
    signUpFee: 100,
    monthlyPrice: 450,
    yearlyPrice: 5350,
    monthlyUrl: "https://buy.stripe.com/6oU28qave8At3W3bSC5Ne0a",
    yearlyUrl: "https://buy.stripe.com/dRmaEWdHq03XeAH5ue5Ne0b",
  },
];

export default PricingCards;
