// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GiOverkill } from "react-icons/gi";
import { GiSamusHelmet } from "react-icons/gi";
import { GiAstronautHelmet } from "react-icons/gi";
import { BsInfoCircleFill  } from "react-icons/bs";
import { useDispatch } from "react-redux";
import {SetClientSecret} from '../features/Payment/PaymentSlice';


const MAP_PRICING  = {
  "Starter": "Starter($20/Mo or $240/yr)",
  "Standard": "Standard ($40/Mo or $480/yr)",
  "Premium": "Premium ($60/Mo or $720/yr)"
}

const PRICING_VALUES = {
  "Starter($20/Mo or $240/yr)": [
    "price_1OSQa5JIuFCCTBU9Ss0BnzNy",
    "price_1OfTOXJIuFCCTBU9RL3Kc7m1",
  ],
  "Standard ($40/Mo or $480/yr)": [
    "price_1OfTMbJIuFCCTBU914D48xbg",
    "price_1OfTQrJIuFCCTBU9K8hk2vEb",
  ],
  "Premium ($60/Mo or $720/yr)": [
    "price_1OfTnKJIuFCCTBU9fP6Ib2bH",
    "price_1OfTnqJIuFCCTBU9JRsfpgtl",
  ],
};

function PricingCards({ monthlyPrice }) {
    const [hoverService, setHoverService] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
  // const interval = monthlyPrice ? "month" : "year";
  console.log(monthlyPrice);
  const handleClick = async (selectedService) => {
    selectedService = MAP_PRICING[selectedService];
    console.log(selectedService);
      const response = await (await fetch(
        "http://localhost:3001/api/payment/create-subscription",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            //paymentMethod: paymentMethod?.paymentMethod?.id,
            priceId:
              PRICING_VALUES[selectedService][monthlyPrice ? 0 : 1],
          }),
        }
      )).json();
      console.log(response.clientSecret);
      dispatch(SetClientSecret(response.clientSecret));
      navigate('/', {
        state: {
          isMonthly: monthlyPrice,
          SelectedServiceName: data.name
        }
      })
  }
  return (
    <>
      <div className="relative isolate overflow-hidden bg-blend-hue">
        <img
          src="https://www.tailwindtap.com/assets/components/pricing/flexible-pricing/office.jpg"
          alt="high demand pricing plan background"
          className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-90"
        />
        {/* start of card */}
        <div className="max-2xl:m-10 max-sm:m-auto mx-auto montserrat-font lg:bg-transparent flex justify-center max-2xl:flex-col xl:flex-row lg:flex-row px-6  py-12 2xl:px-72  gap-6 items-center lg:items-stretch z-10">
          {PRICING_DATA.map((data, index) => (
            <div key={index} className="relative w-full lg:w-1/3 max-w-full  ">
              <div className="max-w-full p-6 bg-[#FBFCFD] group h-full rounded-2xl lg:hover:-translate-y-6 ease-in duration-300 hover:bg-[#061741] hover:text-[#FBFCFD] border xl:border-none border-[#0B0641]">
                <div className="flex flex-row gap-5 items-center">
                  <div>{data.iconComponent}</div>
                  <p className="zen-dots-font font-normal max-sm:text-[1.5rem] tracking-wide sm:text-3xl">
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
                    <div className=" max-sm:flex-col leading-9 flex justify-between items-center">
                      <div className="flex items-center text-[2.2rem] font-bold mb-1 max-sm:text-[1.75rem]">
                        ${data.signUpFee}
                        <p className="ml-2 text-xs font-normal ">Sign Up</p>
                      </div>
                      <div className="flex items-center justify-between text-[2.2rem] font-bold max-sm:text-[1.75rem]">
                        ${monthlyPrice ? data.monthlyPrice : data.yearlyPrice}
                        <p className="ml-2 text-xs font-normal">
                          {" "}
                          /{monthlyPrice ? "month" : "year"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <Link
                        // to="/connect"
                        to="/Subscribe"
                        state= {
                          {
                            isMonthly: monthlyPrice,
                            SelectedServiceName: data.name
                          }
                        }
                        className="zen-dots-font max-sm:mt-4  mt-6 flex w-full px-4 py-3 bg-[#FFF5FA] text-[#b41dff] group-hover:text-white group-hover:bg-[#8a1dff] font-semibold text-xl justify-center rounded-md max-xs:text-[1rem] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "
                      >
                        Choose
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <p className="text-center mx-6 py-4 text-sm text-[#A9A9AA] montserrat-font">
            Note: Hosting and domain services are not included in the pricing.
            Clients are responsible for securing their own hosting and domain.
            If assistance is needed in setting up a domain, standard rates will
            apply along with the hours spent on the service.
          </p>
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
    name: "Starter",
    iconComponent: <GiOverkill className="h-8 w-8" />,
    benefits: [
      "Custom landing page",
      "mobile-friendly",
      "Content updates.",
      "Single webpage.",
      "Contact form",
      {
        text: "Deploy your website online.",
        info: "Already have a website? Choosing this plan will provide benefits for maintaining and updating your existing site. If you need a new website, these benefits will be applied as followed.",
      },
    ],
    signUpFee: 100,
    monthlyPrice: 25,
    yearlyPrice: 250,
    //300
  },
  {
    name: "Standard",
    iconComponent: <GiSamusHelmet className="h-8 w-8" />,
    benefits: [
      "Starter Plan",
      "Custom branded logo.",
      "Up to eight website pages.",
      "10 revisions/ month",
      "Basic SEO optimization",
      {
        text: "Security & performance check.",
        info: "Already have a website? Choosing this plan will provide benefits for maintaining and updating your existing site. If you need a new website, these benefits will be applied as followed.",
      },
    ],
    signUpFee: 150,
    monthlyPrice: 40,
    yearlyPrice: 430,
    //480
  },
  {
    name: "Premium",
    iconComponent: <GiAstronautHelmet className=" h-8 w-8 " />,
    benefits: [
      "Standard Plan",
      "Custom business card design.",
      "Up to twelve website pages.",
      "20 revisions/ month",
      "Advanced SEO optimization",
      {
        text: "Integrate advanced unctionalities ",
        info: "Already have a website? Choosing this plan will provide benefits for maintaining and updating your existing site. If you need a new website, these benefits will be applied as followed.",
      },
    ],
    signUpFee: 200,
    monthlyPrice: 60,
    yearlyPrice: 670,
    //720
  },
];

export default PricingCards;
