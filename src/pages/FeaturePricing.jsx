import { useState } from "react";
import PricingCards from "../components/PricingCards";
import FAQPricing from "../components/FAQPricing";

const FeaturePricing = () => {
  const [monthlyPrice, setMonthlyPrice] = useState(true);

  return (
    <div id="pricing" className="relative isolate overflow-hidden sm:pt-32">
      <div className="relative isolate px-6 pt-32 sm:pt-8 lg:px-44 lg:pt-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center lg:text-6xl md:text-5xl sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 dark:text-[#f4f4f6]">
            Choose a maintenance plan that’s right for you
          </h1>
          <p className="mt-4 text-center text-sm md:text-base text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            All plans include initial setup and onboarding.
          </p>
        </div>

        <div className="mx-auto max-w-2xl py-10 max-sm:pb-0 sm:pt-10 lg:pt-20 text-base gap-2 flex items-center justify-center max-sm:text-sm montserrat-font">
          <label
            htmlFor="billing-period-toggle"
            className="inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="text-sm font-medium">Monthly</span>

            <input
              type="checkbox"
              role="switch"
              id="billing-period-toggle"
              checked={!monthlyPrice}
              onChange={(e) => setMonthlyPrice(!e.target.checked)}
              className="sr-only peer"
              aria-label="Billing period toggle. Monthly or yearly pricing"
            />

            <span
              className="relative w-9 h-5 bg-gray-200 dark:bg-[#2b2b38] rounded-full peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[#8A1DFF]
      peer-checked:bg-[#8A1DFF]
      after:content-[''] after:absolute after:top-[2px] after:left-0.5
      after:h-4 after:w-4 after:rounded-full after:bg-[#FBFCFD] dark:after:bg-[#18181f] after:border
      after:border-gray-300 after:transition-all peer-checked:after:translate-x-full"
            />

            <span className="text-sm font-medium">Yearly</span>
          </label>
        </div>

        <div className="text-center pb-10 max-sm:py-4 mx-auto relative z-20 montserrat-font">
          <p className="text-sm md:text-base text-center text-slate-600 dark:text-[#b0b0c0]">
            <span className="text-[#8A1DFF] dark:text-[#b388ff] font-medium">Save $50</span> with an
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
