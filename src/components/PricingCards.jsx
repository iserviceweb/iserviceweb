import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BsInfoCircleFill } from "react-icons/bs";
import {
  GlobeAltIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

function PricingCard({
  data,
  monthlyPrice,
  openDetailsPlan,
  setOpenDetailsPlan,
  isMobile = false,
}) {
  const isDetailsOpen = openDetailsPlan === data.name;

  return (
    <div className="relative flex h-full w-full flex-col rounded-2xl border border-[#0B0641] dark:border-[#2b2b38] bg-[#FBFCFD] dark:bg-[#18181f] p-6 max-sm:p-4 group transition-all duration-300 ease-in hover:bg-[#061741] hover:text-[#FBFCFD] xl:border-none lg:hover:-translate-y-6">
      <div className="flex flex-row items-center gap-5 max-sm:gap-3">
        <div aria-hidden="true">{data.iconComponent}</div>
        <h2 className="zen-dots-font font-normal sm:text-2xl max-sm:text-[1.2rem] tracking-wide">
          {data.name}
        </h2>
      </div>

      <h3 className="mt-4 flex text-xl font-semibold tracking-tight text-[#A9A9AA] dark:text-[#b0b0c0]">
        What You&apos;ll Get
      </h3>

      <div className="flex-1">
        {data.benefits.map((benefit, index) => {
          const label = typeof benefit === "string" ? benefit : benefit.text;
          return (
            <div
              key={index}
              className="relative mt-3 max-sm:mt-4 flex flex-row items-start gap-2 text-left text-lg max-sm:text-[1rem] leading-8"
            >
              <div className="pt-1 shrink-0" aria-hidden="true">
                <RightIcon />
              </div>

              <span className="text-sm">{label}</span>

              {benefit.info && (
                <>
                  <button
                    type="button"
                    aria-label={`View details for ${data.name}`}
                    aria-expanded={isDetailsOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenDetailsPlan(isDetailsOpen ? null : data.name);
                    }}
                    className="info-popup-container ml-auto shrink-0 rounded-full p-0.5 text-[#8A1DFF] dark:text-[#b388ff] transition-colors hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
                  >
                    <BsInfoCircleFill aria-hidden="true" className="h-4 w-4" />
                  </button>

                  {isDetailsOpen && (
                    <div
                      role="region"
                      aria-label={`${data.name} details`}
                      className={`info-popup-container absolute z-30 rounded border-l-4 border-[#8A1DFF] bg-[#F2E9FF] dark:bg-[#1d1d26] p-3 text-sm text-[#1C1C1E] dark:text-[#f4f4f6] shadow-lg ${
                        isMobile
                          ? "bottom-full left-0 right-0 mb-2"
                          : "bottom-full right-0 mb-2 w-72 max-w-[calc(100vw-3rem)]"
                      }`}
                    >
                      <p className="mb-1 font-bold">{data.name}</p>
                      <div className="text-xs leading-5 text-gray-800 dark:text-[#e6e6ec]">
                        {benefit.info}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="my-4 border border-dashed border-[#A9A9AA] tracking-widest" />

      <div className="mt-auto">
        <div className="flex items-center justify-center leading-9">
          <div className="flex items-center justify-center text-[3.8rem] font-bold max-sm:text-[2.8rem]">
            ${monthlyPrice ? data.monthlyPrice : data.yearlyPrice}
            <span className="ml-2 text-xs font-normal">
              /{monthlyPrice ? "month" : "year"}
            </span>
          </div>
        </div>

        <a
          href={monthlyPrice ? data.monthlyUrl : data.yearlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="zen-dots-font mt-6 max-sm:mt-4 flex w-full justify-center rounded-md bg-[#F2E9FF] dark:bg-[#1d1d26] px-4 py-3 text-xl max-sm:text-[1rem] font-semibold text-[#6A1FCC] dark:text-[#c9a6ff] shadow-sm transition-colors group-hover:bg-[#8A1DFF] group-hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
        >
          Subscribe
        </a>
      </div>
    </div>
  );
}

function PricingCards({ monthlyPrice }) {
  const [openDetailsPlan, setOpenDetailsPlan] = useState(null);
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!openDetailsPlan) return;

    const handleClose = () => setOpenDetailsPlan(null);
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".info-popup-container")) {
        handleClose();
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("scroll", handleClose, { passive: true });
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleClose);
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDetailsPlan]);

  return (
    <div className="relative isolate overflow-hidden bg-blend-hue">
      <img
        src="https://images.pexels.com/photos/764310/pexels-photo-764310.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Snow-covered city park with festive lights in the distance"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover md:object-center opacity-90"
      />
      <div className="absolute inset-0 bg-black opacity-50" aria-hidden="true" />

      {/* Desktop / Tablet Grid */}
      <div className="relative z-10 hidden md:flex max-2xl:m-10 mx-auto montserrat-font lg:bg-transparent justify-center max-2xl:flex-col xl:flex-row lg:flex-row px-6 py-12 2xl:px-72 gap-6 items-center lg:items-stretch">
        {PRICING_DATA.map((data) => (
          <div key={data.name} className="relative w-full lg:w-1/3 max-w-full">
            <PricingCard
              data={data}
              monthlyPrice={monthlyPrice}
              openDetailsPlan={openDetailsPlan}
              setOpenDetailsPlan={setOpenDetailsPlan}
            />
          </div>
        ))}
      </div>

      {/* Mobile Carousel */}
      <div className="relative z-10 md:hidden py-12">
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
                  index + (distance > 0 ? 1 : -1),
                ),
              ),
            );
          }}
        >
          <div
            className="flex w-full transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${activePlanIndex * 100}%)` }}
          >
            {PRICING_DATA.map((data) => (
              <div
                key={data.name}
                className="w-full shrink-0 px-4 montserrat-font"
              >
                <PricingCard
                  data={data}
                  monthlyPrice={monthlyPrice}
                  openDetailsPlan={openDetailsPlan}
                  setOpenDetailsPlan={setOpenDetailsPlan}
                  isMobile
                />
              </div>
            ))}
          </div>

        </div>

        <div className="mt-5 flex items-center justify-center gap-5" aria-label="Pricing plan navigation">
          <button
            type="button"
            onClick={() => setActivePlanIndex((index) => Math.max(0, index - 1))}
            aria-label="Previous pricing plan"
            disabled={activePlanIndex === 0}
            className="rounded-full bg-white/10 p-2 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-3" aria-label="Choose a pricing plan">
            {PRICING_DATA.map((data, index) => (
              <button
                key={data.name}
                type="button"
                aria-label={`Go to ${data.name}`}
                aria-current={activePlanIndex === index ? "true" : undefined}
                onClick={() => setActivePlanIndex(index)}
                className={`h-3 w-3 rounded-full cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#061741] ${
                  activePlanIndex === index
                    ? "scale-110 bg-white dark:bg-[#18181f]"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActivePlanIndex((index) => Math.min(PRICING_DATA.length - 1, index + 1))}
            aria-label="Next pricing plan"
            disabled={activePlanIndex === PRICING_DATA.length - 1}
            className="rounded-full bg-white/10 p-2 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Custom Website Build Button */}
      <div className="relative z-10 mx-6 mb-10 flex justify-center py-4">
        <Link
          to="/connect?service=custom-website"
          className="w-full max-w-xl rounded-2xl bg-[#8a1dff] px-8 py-5 max-sm:px-4 max-sm:py-4 text-center text-xl max-sm:text-[1rem] font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#6f16cc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white montserrat-font"
        >
          Need a Custom Website Built? Get a Quote
        </Link>
      </div>
    </div>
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
    iconComponent: (
      <ShieldCheckIcon className="h-8 w-8 text-[#1D4ED8] transition-colors group-hover:text-[#67E8F9] max-sm:h-6 max-sm:w-6" />
    ),
    benefits: [
      "Monthly SSL, security-header & platform-stability audit",
      "2 quick-fix or content updates/month (up to 30 mins each)",
      "Uptime, domain & hosting alerts (business-hours response)",
      "Mobile responsiveness & browser compatibility checks",
      "Bug-fix troubleshooting (up to 30 mins per issue)",
      {
        text: "View plan details",
        info: (
          <>
            Includes a monthly SSL, security-header, and platform-stability
            audit; two quick-fix or content updates per month (up to 30 minutes
            each); uptime, domain, and hosting alerts with business-hours
            response; regular mobile and browser checks; and troubleshooting
            for existing features (up to 30 minutes per issue).
          </>
        ),
      },
    ],
    monthlyPrice: 100,
    yearlyPrice: 1150,
    monthlyUrl: "https://buy.stripe.com/eVq6oGfPy6slfELbSC5Ne06",
    yearlyUrl: "https://buy.stripe.com/28EcN4cDm4kd78faOy5Ne07",
  },
  {
    name: "Standard Maintenance",
    iconComponent: (
      <WrenchScrewdriverIcon className="h-8 w-8 text-[#6A1FCC] dark:text-[#c9a6ff] transition-colors group-hover:text-[#BFC3FF] max-sm:h-6 max-sm:w-6" />
    ),
    benefits: [
      "Up to 3 hours/month for minor layout, design, or functional updates",
      "Monthly speed and performance optimization",
      "Plugin, theme & third-party integration updates",
      "Malware scans and database backups",
      "Priority response within 24 hours",
      {
        text: "View plan details",
        info: (
          <>
            Includes up to three hours per month for minor layout, design, or
            functional updates; monthly speed and performance optimization;
            plugin, theme, and third-party integration updates; proactive
            malware scans and database backups; and a response within 24 hours.
          </>
        ),
      },
    ],
    monthlyPrice: 225,
    yearlyPrice: 2650,
    monthlyUrl: "https://buy.stripe.com/7sY4gy1YIdUN64b5ue5Ne08",
    yearlyUrl: "https://buy.stripe.com/eVq4gyave8AtfEL5ue5Ne09",
  },
  {
    name: "Premium Maintenance",
    iconComponent: (
      <GlobeAltIcon className="h-8 w-8 text-[#A21CAF] transition-colors group-hover:text-[#F0ABFC] max-sm:h-6 max-sm:w-6" />
    ),
    benefits: [
      "Up to 8 hours/month for high-priority updates",
      "Same-day urgent support during business hours",
      "Monthly technical SEO audit",
      "Monthly 30-minute strategy consultation",
      "Monthly site stability review",
      {
        text: "View plan details",
        info: (
          <>
            Includes up to eight hours per month for high-priority updates;
            same-day urgent support during business hours; a monthly technical
            SEO audit covering broken links, metadata, and search visibility; a
            30-minute strategy consultation; and a site stability review for
            security, updates, and platform health.
          </>
        ),
      },
    ],
    monthlyPrice: 450,
    yearlyPrice: 5350,
    monthlyUrl: "https://buy.stripe.com/6oU28qave8At3W3bSC5Ne0a",
    yearlyUrl: "https://buy.stripe.com/dRmaEWdHq03XeAH5ue5Ne0b",
  },
];

export default PricingCards;
