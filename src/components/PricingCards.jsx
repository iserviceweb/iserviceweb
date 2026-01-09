// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useState } from "react";
import { Link } from "react-router-dom";
import { GiOverkill } from "react-icons/gi";
import { GiSamusHelmet } from "react-icons/gi";
import { GiAstronautHelmet } from "react-icons/gi";
import { BsInfoCircleFill } from "react-icons/bs";
import { Carousel, IconButton } from "@material-tailwind/react";


function PricingCards({ monthlyPrice }) {
    const [hoverService, setHoverService] = useState(null);
  // const interval = monthlyPrice ? "month" : "year";
  const [isHover, setIsHover] = useState(false);

  return (
    <>
      <div className="relative isolate overflow-hidden bg-blend-hue">
        <img
          // src="https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          src="https://images.unsplash.com/photo-1556220079-4f707a952005?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="NYC Vessel Interior"
          className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-90"
        />
        <div class="absolute inset-0 bg-black opacity-50"></div>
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
                        className="ml-auto h-auto w-4 max-sm:w-4 text-blue-500 cursor-pointer hover:text-[#777579]"
                        onClick={() =>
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
                        <div className="absolute opacity-96 bg-red-400 p-2 text-sm rounded shadow-md max-w-xs text-black z-10 mt-8">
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
                      <div className="flex items-center text-[2.2rem] font-bold mb-1 max-sm:text-[1.75rem]">
                        {/* ${data.signUpFee}
                        <p className="ml-2 text-xs font-normal ">Sign Up</p> */}
                      </div>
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
                        // href={data.url}
                        href={!monthlyPrice ? data.yearlyUrl : data.monthlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        // to="/Subscribe"
                        // state= {
                        //   {
                        //     isMonthly: monthlyPrice,
                        //     SelectedServiceName: data.name
                        //   }
                        // }
                        className="zen-dots-font max-sm:mt-4  mt-6 flex w-full px-4 py-3  bg-[#F2E9FF] text-[#6A1FCC] group-hover:text-white group-hover:bg-[#8A1DFF] font-semibold text-xl justify-center rounded-md max-xs:text-[1rem] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:text-[1rem]"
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
        <div
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <div className="md:hidden py-12 z-10 ">
            <Carousel
              className="rounded-xl"
              prevArrow={({ handlePrev }) => (
                <IconButton
                  variant="text"
                  color={isHover ? "white" : "black"}
                  size="xl"
                  onClick={handlePrev}
                  className="!absolute top-[70%] left-6 -translate-y-1/2 text-black bg-slate-300/50 hover:bg-slate-400/70 rounded-full p-1 backdrop-blur-lg  shadow-lg"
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
                </IconButton>
              )}
              nextArrow={({ handleNext }) => (
                <IconButton
                  variant="text"
                  color={isHover ? "white" : "black"}
                  size="xl"
                  onClick={handleNext}
                  className="!absolute top-[70%] right-6 -translate-y-1/2 text-black bg-slate-300/50 hover:bg-slate-400/70 rounded-full p-1 backdrop-blur-lg shadow-lg"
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
                </IconButton>
              )}
              navigation={({ setActiveIndex, activeIndex, length }) => (
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {Array.from({ length }).map((_, i) => (
                    <span
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`h-1 rounded-full cursor-pointer transition-all ${
                        activeIndex === i ? "w-8 bg-white" : "w-4 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              )}
            >
              {PRICING_DATA.map((data, index) => (
                <div key={index} className="mx-auto px-4 montserrat-font">
                  {/* COPY ONLY THE INNER CARD */}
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
                              className="ml-auto h-auto w-4 max-sm:w-4 text-blue-500 cursor-pointer hover:text-[#777579]"
                              onClick={() =>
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
                              <div className="absolute opacity-96 bg-red-400 p-2 text-sm rounded shadow-md max-w-xs text-black z-10 mt-8">
                                <p className="font-semibold">
                                  {hoverService.name}
                                </p>{" "}
                                {hoverService.info && (
                                  <div>{hoverService.info}</div>
                                )}
                              </div>
                            )}
                        </div>
                      ))}

                      <div className="border border-dashed border-[#A9A9AA] tracking-widest my-4" />

                      <div className="h-36">
                        <div className="bottom-6 left-6 right-6 absolute">
                          <div className=" max-sm:flex-col leading-9 flex justify-center items-center">
                            <div className="flex items-center text-[2.2rem] font-bold mb-1 max-sm:text-[1.75rem]">
                              {/* ${data.signUpFee}
                        <p className="ml-2 text-xs font-normal ">Sign Up</p> */}
                            </div>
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
                              // to="/Subscribe"
                              // state= {
                              //   {
                              //     isMonthly: monthlyPrice,
                              //     SelectedServiceName: data.name
                              //   }
                              // }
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
            </Carousel>
          </div>
        </div>

        {/* Custom Website Build Button */}
        <div className="relative z-10 mx-6 py-4 mb-10 flex justify-center">
          <Link
            to="/connect"
            className="w-full max-w-5xl text-center rounded-2xl bg-[#8a1dff] max-sm:px-4 max-sm:py-4 px-8 py-5 text-xl font-semibold text-white shadow-lg hover:bg-[#6f16cc] transition-all duration-300 montserrat-font max-sm:text-[1rem]"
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
    name: "Basic Maintenance",
    iconComponent: <GiOverkill className="h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "Minor updates",
      "Mobile-friendly",
      "Content refreshes",
      "Bug fixes",
      // {
      //   // text: "Deploy your website online.",
      //   // info: "Already have a website? (applies to existing sites)",
      // }
    ],
    signUpFee: 100,
    monthlyPrice: 50,
    yearlyPrice: 650,
    monthlyUrl: "https://buy.stripe.com/bJe14m8n65oh64bbSC5Ne00",
    yearlyUrl: "https://buy.stripe.com/8x214m9ra8AteAH7Cm5Ne03",
  },
  {
    name: "Standard Maintenance",
    iconComponent: <GiSamusHelmet className="h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "All Basics Features",
      "Performance monitoring",
      "Responsive Checks",
      {
        text: "Security & performance check.",
        //   info: "Already have a website? Choosing this plan will provide benefits for maintaining and updating your existing site. If you need a new website, these benefits will be applied as followed.",
      },
    ],
    signUpFee: 100,
    monthlyPrice: 100,
    yearlyPrice: 1250,
    monthlyUrl: "https://buy.stripe.com/dRmcN446QaIB78ff4O5Ne01",
    yearlyUrl: "https://buy.stripe.com/14A8wO5aUg2V9gng8S5Ne04",
  },
  {
    name: "Premium Maintenance",
    iconComponent: <GiAstronautHelmet className=" h-8 w-8 max-sm:h-6 " />,
    benefits: [
      "All Standard Features",
      "Advanced troubleshooting",
      "Multiple updates per month",
      "Full Support",
      // {
      //   text: "Integrate advanced functionalities ",
      // //   info: "Already have a website? Choosing this plan will provide benefits for maintaining and updating your existing site. If you need a new website, these benefits will be applied as followed.",
      // },
    ],
    signUpFee: 100,
    monthlyPrice: 200,
    yearlyPrice: 2450,
    monthlyUrl: "https://buy.stripe.com/5kQ8wObzi9Exbov5ue5Ne02",
    yearlyUrl: "https://buy.stripe.com/4gM00i5aU18164b6yi5Ne05",
  },
];

export default PricingCards;
