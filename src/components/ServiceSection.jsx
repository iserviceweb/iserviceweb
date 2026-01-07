import brand_ui from "../assets/brand_ui.png";
import brand_hero from "../assets/brand_hero.png";
import { Link } from "react-router-dom";
import { InformationCircleIcon,} from "@heroicons/react/20/solid";
import { useState,useRef, useEffect} from "react";


const info = [
  "Keep your website current with design tweaks, content updates, and feature improvements. We make sure your site stays fresh and effective",
  "Diagnose and resolve website issues, enhance load times, and ensure smooth functionality across all devices",
  "Verify that your website performs flawlessly on desktops, tablets, and mobile devices, maintaining usability and design integrity",
  "Protect your website with regular CMS updates, plugin maintenance, and security checks",
  "Manage domain connections, transfers, and professional email setups We also provide guidance on hosting configurations",
  "Evaluate your current website, identify areas for improvement, and develop tailored strategies to enhance performance and user experience",
  "Maintain open communication, answer your questions, and guide you through updates or website improvements",
];

const product = {
  name: "Keep Your Website Running Smoothly",
  title: "Web Support Services",
  breadcrumbs: [{ name: " Our Services " }],
  images: [
    {
      src: brand_ui,
      alt: "Full Home Screen",
    },
    {
      src: brand_hero,
      alt: "Modern hero video on webpage",
    },
  ],

  description:
    "Need a new website? We can help with that too—contact us for a personalized plan.",
  services: [
    "Troubleshooting & Performance Optimization",
    "Responsive & Functional Design Checks",
    "Website Maintenance & Updates",
    "Security & CMS Management",
    "Domain & Hosting Support",
    "Consultation & Strategy",
    "Client Support",
  ],
  details: (
    <p>
      Interested in keeping your website running smoothly and up-to-date? We
      specialize in maintaining, updating, and improving existing websites to
      ensure they stay functional, secure, and optimized.{" "}
      <a
        href="#/service-scope"
        className="text-[#8A1DFF] hover:text-[#6A1FCC] font-semibold"
      >
        See our full service scope
      </a>{" "}
      or contact us for a personalized plan tailored to your website’s needs.
    </p>
  ),
};




function ServiceSection() {


  const [hoverService, setHoverService] = useState(null);

  const popupRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setHoverService(null);
      }
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, []);

useEffect(() => {
  if (!hoverService) return;

  const closeOnScroll = () => setHoverService(null);
  window.addEventListener("scroll", closeOnScroll, { passive: true });

  return () => window.removeEventListener("scroll", closeOnScroll);
}, [hoverService]);


  return (
    <div className="bg-[#FBFCFD]">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8"
          >
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.name}>
                <div className="flex items-center montserrat-font">
                  <p className="mr-2 text-sm font-medium text-gray-900">
                    {breadcrumb.name}
                  </p>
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
            ))}
            <li className="text-sm ">
              <p className="font-medium text-gray-500">{product.title}</p>
            </li>
          </ol>
        </nav>

        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="aspect-h-4 aspect-w-3 hidden overflow-hidden rounded-lg lg:block shadow-lg">
            <img
              src={product.images[0].src}
              alt={product.images[0].alt}
              className=""
            />
          </div>
          <div className="hidden lg:grid lg:grid-cols-1 lg:gap-y-8">
            <div className="aspect-h-4 aspect-w-3 hidden overflow-hidden rounded-lg lg:block shadow-lg">
              <img
                src={product.images[1].src}
                alt={product.images[1].alt}
                className=""
              />
            </div>
          </div>
        </div>

        {/* Product info */}
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto,auto,1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-normal tracking-tight text-gray-900 sm:text-3xl">
              {product.name}
            </h1>
          </div>

          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <div className="mt-6">
              <div className="mt-4 space-y-6 montserrat-font">
                <p className="text-sm text-gray-600 font-thin">
                  {product.details}
                </p>
              </div>
            </div>

            <form className="mt-10">
              <Link
                to="/pricing"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-[#8A1DFF] px-8 py-3 text-base font-medium text-white hover:bg-[#6A1FCC] focus:outline-none focus:ring-2 focus:ring-[#8A1DFF] focus:ring-offset-2"
              >
                view our prices
              </Link>
            </form>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6 ">
            {/* Description  */}

            <div className="space-y-6">
              <p className="font-normal text-gray-500 montserrat-font">
                Need a new website? We can help with that too —{" "}
                <Link to="/connect" className="text-[#8a1dff] hover:underline">
                  contact us
                </Link>{" "}
                for a personalized plan.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-base font-medium text-gray-900">
                {" "}
                Services We Specialize In
              </h3>

              <div className="mt-4 montserrat-font">
                <ul className="space-y-2 px-8 max-sm:px-2 text-sm">
                  {product.services.map((service, index) => (
                    <li
                      key={service}
                      className="text-gray-400 flex justify-between items-center relative"
                    >
                      <span className="text-gray-600">{service}</span>

                      <InformationCircleIcon
                        className="ml-2 h-5 w-5 flex-shrink-0  text-[#8A1DFF] hover:text-[#6A1FCC]"
                        onClick={() =>
                          setHoverService(hoverService === index ? null : index)
                        }
                      />
                      {hoverService === index && (
                        <div
                          ref={popupRef}
                          className="absolute opacity-95 bg-[#F2E9FF] p-2 text-sm rounded shadow-md max-w-xs text-[#1C1C1E] z-10 border-l-2 border-[#8A1DFF] "
                        >
                          <p className="font-semibold">{service}:</p>{" "}
                          {info[index]}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceSection;