import autoRepairBefore from "../assets/auto_repair_before.webp";
import autoRepairAfter from "../assets/auto_repair_after.webp";
import { Link } from "react-router-dom";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid";
import { useState, useRef, useEffect } from "react";

const SERVICES = [
  {
    name: "Web Production & Landing Pages",
    description:
      "Plan, build, and refine websites and focused landing pages for your business goals.",
  },
  {
    name: "A/B Testing & Conversion Optimization",
    description:
      "Compare page experiences, measure completed actions, and use the findings to reduce friction and improve conversions.",
  },
  {
    name: "Troubleshooting & Performance Optimization",
    description:
      "Diagnose and resolve website issues, enhance load times, and ensure smooth functionality across all devices.",
  },
  {
    name: "SEO & Accessibility Basics",
    description:
      "Apply foundational on-page SEO and accessibility practices, alongside responsive and cross-browser checks.",
  },
  {
    name: "Ongoing Website Maintenance",
    description:
      "Keep your website current with design tweaks, content updates, and feature improvements. We make sure your site stays fresh and effective.",
  },
  {
    name: "Security & CMS Management",
    description:
      "Protect your website with regular CMS updates, plugin maintenance, and security checks.",
  },
  {
    name: "Domain & Hosting Support",
    description:
      "Manage domain connections, transfers, and professional email setups. We also provide guidance on hosting configurations.",
  },
  {
    name: "Consultation & Strategy",
    description:
      "Evaluate your current website, identify areas for improvement, and develop tailored strategies to enhance performance and user experience.",
  },
  {
    name: "Client Support",
    description:
      "Maintain open communication, answer your questions, and guide you through updates or website improvements.",
  },
];

const IMAGES = [
  {
    src: autoRepairBefore,
    label: "Before",
    alt: "Dated boxed-layout Honest Auto repair website with muted slate header and plain sidebar form",
  },
  {
    src: autoRepairAfter,
    label: "After",
    alt: "Redesigned Honest Auto repair website with a modern deep navy, white, and violet layout",
  },
];

function ServiceSection() {
  const [openServiceIndex, setOpenServiceIndex] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeItemRef = useRef(null);
  const touchStartX = useRef(null);

  const showAdjacentImage = (direction) => {
    setActiveImageIndex(
      (currentIndex) =>
        (currentIndex + direction + IMAGES.length) % IMAGES.length,
    );
  };

  const handleImageTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleImageTouchEnd = (event) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined) return;

    const distance = endX - startX;
    if (Math.abs(distance) < 50) return;
    showAdjacentImage(distance < 0 ? 1 : -1);
  };

  useEffect(() => {
    if (openServiceIndex === null) return;

    function handleOutside(e) {
      if (activeItemRef.current && !activeItemRef.current.contains(e.target)) {
        setOpenServiceIndex(null);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpenServiceIndex(null);
      }
    }

    const closeOnScroll = () => setOpenServiceIndex(null);

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", closeOnScroll, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, [openServiceIndex]);

  return (
    <div className="bg-[#FBFCFD] dark:bg-[#121216]">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8 montserrat-font">
            <li>
              <div className="flex items-center">
                <Link
                  to="/"
                  className="mr-2 text-sm font-medium text-gray-900 dark:text-[#f4f4f6] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline"
                >
                  Home
                </Link>
                <svg
                  width={16}
                  height={20}
                  viewBox="0 0 16 20"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-5 w-4 text-gray-300"
                >
                  <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                </svg>
              </div>
            </li>
            <li className="text-sm" aria-current="page">
              <span className="font-medium text-gray-500 dark:text-[#b0b0c0]">Services</span>
            </li>
          </ol>
        </nav>

        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
          <div
            className="touch-pan-y lg:hidden"
            onTouchStart={handleImageTouchStart}
            onTouchEnd={handleImageTouchEnd}
          >
            <ServiceImage image={IMAGES[activeImageIndex]} />
            <div className="mt-4 flex items-center justify-center gap-5">
              <button
                type="button"
                aria-label="Show previous service image"
                onClick={() => showAdjacentImage(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-white dark:bg-[#18181f] text-[#8A1DFF] dark:text-[#b388ff] shadow-sm transition hover:bg-[#F4EEFF] dark:hover:bg-[#2a2140] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
              >
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              </button>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="min-w-24 text-center text-sm font-medium text-gray-600 dark:text-[#b0b0c0] montserrat-font"
              >
                {IMAGES[activeImageIndex].label} · {activeImageIndex + 1} of{" "}
                {IMAGES.length}
              </p>
              <button
                type="button"
                aria-label="Show next service image"
                onClick={() => showAdjacentImage(1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-white dark:bg-[#18181f] text-[#8A1DFF] dark:text-[#b388ff] shadow-sm transition hover:bg-[#F4EEFF] dark:hover:bg-[#2a2140] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
              >
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-x-8">
            {IMAGES.map((image) => (
              <ServiceImage key={image.label} image={image} />
            ))}
          </div>
        </div>

        {/* Service info */}
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto,auto,1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h2 className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl">
              Keep Your Website Running Smoothly
            </h2>
          </div>

          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <div className="mt-6 space-y-6 montserrat-font">
              <p className="text-sm leading-6 text-gray-600 dark:text-[#b0b0c0]">
                Interested in keeping your website running smoothly and
                up-to-date? We specialize in maintaining, updating, and
                improving existing websites to ensure they stay functional,
                secure, and optimized.{" "}
                <Link
                  to="/service-scope"
                  className="font-semibold text-[#8A1DFF] dark:text-[#b388ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline"
                >
                  See our full service scope
                </Link>{" "}
                or{" "}
                <Link
                  to="/connect"
                  className="font-semibold text-[#8A1DFF] dark:text-[#b388ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline"
                >
                  contact us
                </Link>{" "}
                for a personalized plan tailored to your website’s needs.
              </p>
            </div>

            <div className="mt-10">
              <Link
                to="/pricing"
                className="flex w-full items-center justify-center rounded-md border border-transparent bg-[#8A1DFF] px-8 py-3 text-base font-medium text-white transition-colors hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 montserrat-font"
              >
                View Our Prices
              </Link>
            </div>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6">
            <div className="space-y-6">
              <p className="font-normal text-gray-600 dark:text-[#b0b0c0] montserrat-font">
                Need a new website? We can help with that too —{" "}
                <Link
                  to="/connect"
                  className="font-medium text-[#8a1dff] dark:text-[#b388ff] underline hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] focus:underline"
                >
                  contact us
                </Link>{" "}
                for a personalized plan.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-base font-medium text-gray-900 dark:text-[#f4f4f6] montserrat-font">
                Services We Specialize In
              </h3>

              <div className="mt-4 montserrat-font">
                <ul className="space-y-2 px-8 max-sm:px-2 text-sm">
                  {SERVICES.map((service, index) => {
                    const isOpen = openServiceIndex === index;
                    return (
                      <li
                        key={service.name}
                        ref={isOpen ? activeItemRef : null}
                        className="relative flex items-center justify-between text-gray-600 dark:text-[#b0b0c0]"
                      >
                        <span>{service.name}</span>

                        <button
                          type="button"
                          aria-label={`More info about ${service.name}`}
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenServiceIndex(isOpen ? null : index)
                          }
                          className="ml-2 shrink-0 rounded-full p-0.5 text-[#8A1DFF] dark:text-[#b388ff] transition-colors hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
                        >
                          <InformationCircleIcon
                            aria-hidden="true"
                            className="h-5 w-5"
                          />
                        </button>

                        {isOpen && (
                          <div
                            role="region"
                            aria-label={service.name}
                            className="absolute right-0 top-full z-20 mt-2 w-72 max-w-[calc(100vw-3rem)] rounded border-l-2 border-[#8A1DFF] bg-[#F2E9FF] dark:bg-[#1d1d26] p-3 text-sm text-[#1C1C1E] dark:text-[#f4f4f6] shadow-md"
                          >
                            <p className="font-semibold">{service.name}:</p>
                            <p className="mt-1 text-xs leading-5 text-gray-800 dark:text-[#e6e6ec]">
                              {service.description}
                            </p>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceImage({ image }) {
  const isBeforeImage = image.label === "Before";

  return (
    <figure>
      <figcaption className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-600 dark:text-[#b0b0c0] montserrat-font">
        {image.label}
      </figcaption>
      <div
        className={`aspect-square overflow-hidden rounded-xl shadow-lg ${
          isBeforeImage
            ? "border border-gray-200 dark:border-[#2b2b38] bg-[#F1F3F8] dark:bg-[#1d1d26]"
            : "border border-[#8A1DFF]/20 bg-[#F1F3F8] dark:bg-[#1d1d26]"
        }`}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={1024}
          height={1024}
          className="h-full w-full object-cover"
        />
      </div>
    </figure>
  );
}

export default ServiceSection;
