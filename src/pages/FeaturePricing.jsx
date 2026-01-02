import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
//import { Elements } from "@stripe/react-stripe-js";
import PricingCards from "../components/PricingCards";
import FAQPricing from "../components/FAQPricing";

const stripePromise = loadStripe(
  "pk_test_51OPoXWJIuFCCTBU9VQf2BF9HTo5JDFvWKqMKNE39j1C9y2z9qJJrmiZerGczPVczSAritphjUhL0rtjcHaMuf2Rn00ntnHt49a"
);

const FeaturePricing = () => {
  const [monthlyPrice, setMonthlyPrice] = useState(true);
 

  return (
    <div
      id="pricing"
      className="relative isolate overflow-hidden sm:pt-32 bg-blend-overlay"
    >
      <div className=" pt-32 lg:pt-20 sm:pt-28 lg:px-44 relative isolate px-6 ">
        <div className="mx-auto max-w-4xl ">
          <h2 className="text-center lg:text-6xl md:text-5xl sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Choose a maintenance plan that’s right for you
          </h2>
          <p className="mt-4 text-center text-sm md:text-base text-gray-600 montserrat-font">
            All plans include initial setup and onboarding.
          </p>
        </div>
        <div className="mx-auto max-w-2xl py-10 max-sm:pb-0 sm:pt-10 lg:pt-20 text-base gap-2 flex items-center justify-center max-sm:text-sm ">
          <p>monthly </p>
          <div className="items-center">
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
              <div
                className="w-9 h-5 flex-1 align-middle bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-[#8A1DFF] rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-0.5 after:bg-[#FBFCFD] after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#8A1DFF]
"
              ></div>
            </label>
          </div>
          <p>yearly</p>
        </div>
        <div className="text-center pb-10  max-sm:py-4 mx-auto relative z-20">
          <p className="text-sm md:text-base text-center text-slate-600">
            <span className="text-[#8A1DFF] font-medium">Save $50</span> with an
            annual subscription
          </p>
        </div>
      </div>
      <PricingCards monthlyPrice={monthlyPrice} />
      <FAQPricing />
    </div>
  );
};

export default FeaturePricing;