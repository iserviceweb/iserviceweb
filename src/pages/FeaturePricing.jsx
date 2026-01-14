import { useState } from "react";
import PricingCards from "../components/PricingCards";
import FAQPricing from "../components/FAQPricing";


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

        <div className="mx-auto max-w-2xl py-10 max-sm:pb-0 sm:pt-10 lg:pt-20 text-base gap-2 flex items-center justify-center max-sm:text-sm montserrat-font">
          <label
            htmlFor="small-toggle"
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="text-sm font-medium">Monthly</span>

            <input
              type="checkbox"
              id="small-toggle"
              onChange={() => setMonthlyPrice(!monthlyPrice)}
              className="sr-only peer"
              aria-label="Billing period toggle. Monthly or yearly pricing"
            />

            <span
              className="relative w-9 h-5 bg-gray-200 rounded-full peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#8A1DFF]
      peer-checked:bg-[#8A1DFF]
      after:content-[''] after:absolute after:top-[2px] after:left-0.5
      after:h-4 after:w-4 after:rounded-full after:bg-[#FBFCFD] after:border
      after:border-gray-300 after:transition-all peer-checked:after:translate-x-full"
            />

            <span className="text-sm font-medium">Yearly</span>
          </label>
        </div>

        <div className="text-center pb-10  max-sm:py-4 mx-auto relative z-20 montserrat-font">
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