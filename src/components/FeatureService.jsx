import {
  CloudArrowUpIcon,
  GlobeAltIcon,
  ServerIcon,
} from "@heroicons/react/20/solid";
import ui_work from "../assets/brand_ui.png";
import { Link } from "react-router-dom";

const features = [
  {
    name: "Website Creation.",
    description:
      "Unlock your online potential. We create custom websites with user-friendly designs.",
    icon: GlobeAltIcon,
  },
  {
    name: "Website maintenance.",
    description:
      " Keep your website fresh and functional. We ensure it's always up-to-date and responsive.",
    icon: CloudArrowUpIcon,
  },
  {
    name: "Domain Transfer.",
    description:
      "Effortless domain name transfers. Seamlessly move your domains to our platform.",
    icon: ServerIcon,
  },
];

function FeatureService() {
  return (
    <div className="overflow-hidden bg-[#FBFCFD] py-20 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg ">
              <h2 className="text-base font-semibold leading-7 montserrat-font">
                work smarter
              </h2>
              <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 sm:text-3xl">
                <span className="text-[#8A1DFF]">Top Rated</span> Services
              </p>
              <p className="mt-6 text-lg leading-8 max-sm:text-[1rem] text-gray-600 montserrat-font">
                Is your websites up to date? Our experts ensure design
                integrity, responsiveness, and flawless functionality. Keep your
                online presence fresh and engaging.{" "}
                {/* <Link
                  to="/services"
                  className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline font-medium"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link> */}
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-gray-900">
                      <feature.icon
                        className="absolute left-1 top-1 h-5 w-5 text-[#8A1DFF] hover:text-[#6A1FCC]"
                        aria-hidden="true"
                      />
                      {feature.name}
                    </dt>{" "}
                    <dd className="inline montserrat-font">
                      {feature.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <img
            src={ui_work}
            alt="Product screenshot"
            className="w-[48rem] max-sm:w-[36rem] max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-[57rem] md:-ml-4 lg:-ml-0"
            width={2432}
            height={1442}
          />
        </div>
      </div>
    </div>
  );
}

export default FeatureService;
