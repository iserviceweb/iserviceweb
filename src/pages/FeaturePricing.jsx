import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

import PricingCards from "../components/PricingCards";


const stripePromise = loadStripe(
  "pk_test_51OPoXWJIuFCCTBU9VQf2BF9HTo5JDFvWKqMKNE39j1C9y2z9qJJrmiZerGczPVczSAritphjUhL0rtjcHaMuf2Rn00ntnHt49a"
);

const FeaturePricing = () => {
  const [monthlyPrice, setMonthlyPrice] = useState(true);
  

  const Arrow = ({ strokColor }) => {
    return (
      <svg
        width="100"
        height="80"
        viewBox="0 0 107 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 md:w-20 h-20 -mt-0"
      >
        <path
          d="M95.4463 61.5975C83.1573 64.6611 68.4838 65.2433 57.6839 57.506C50.782 52.5613 47.1171 42.5628 49.6964 34.4471C52.1324 26.7825 57.8212 20.0482 66.3457 20.2534C70.789 20.3604 74.6201 22.4047 75.429 27.084C76.6648 34.2329 69.5331 41.6308 63.8629 44.7405C46.1672 54.4452 21.1341 53.9052 4.27686 42.6407"
          stroke={strokColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M11.7068 55.8447C9.64482 52.9634 5.14208 46.2418 3.62681 42.4054"
          stroke={strokColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M3.62695 42.4055C7.1396 41.942 15.124 40.6363 18.9603 39.121"
          stroke={strokColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  };

  return (
    <div
      id="pricing"
      className="relative isolate overflow-hidden sm:pt-32 bg-blend-overlay"
    >
      <div className=" pt-32 lg:pt-20 sm:pt-28 lg:px-44 relative isolate px-6 ">
        <div className="mx-auto max-w-4xl ">
          <h2 className="text-center lg:text-6xl md:text-5xl sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Choose a plan that's right for you!
          </h2>
        </div>
        <div className="mx-auto max-w-2xl py-10 sm:pt-10 lg:pt-20 text-base gap-4 flex items-center 2xl:justify-center lg:justify-center md:justify-center sm:justify-center max-sm:justify-center max-sm:flex-row max-sm:gap-2  max-sm:text-sm max-sm:ml-4">
          <p>Pay monthly </p>
          <div className="items-center flex">
            <label
              htmlFor="small-toggle"
              className="inline-flex relative cursor-pointer "
            >
              <input
                type="checkbox"
                value=""
                onClick={() => setMonthlyPrice(!monthlyPrice)}
                id="small-toggle"
                className="sr-only peer"
              />
              <div className="w-9 h-5 flex-1 align-middle bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-0.5 after:bg-[#FBFCFD] after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-[#00b2f9f0] "></div>
            </label>
          </div>
          <p>Pay yearly</p>
          <div className=" flex items-center pt-2 md:pt-10">
            <Arrow strokColor={`#8a1dff`} />
            <p className=" text-sm md:text-lg text-[#8a1dff] pt-2 max-sm:text-xs">
              Save $50
            </p>
          </div>
        </div>
      </div>
      <PricingCards monthlyPrice={monthlyPrice} />
    </div>
  );
};

export default FeaturePricing;
