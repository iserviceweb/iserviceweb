import {
  ChartBarIcon,
  CheckCircleIcon,
  CloudArrowUpIcon,
  GlobeAltIcon,
} from "@heroicons/react/20/solid";
import ui_work from "../assets/isw_main_homepage.webp";
import ui_work_desktop from "../assets/isw_main_homepage_912.webp";
import ui_work_small from "../assets/isw_main_homepage_640.webp";

const features = [
  {
    name: "Ongoing website maintenance.",
    description:
      " Keep your website fresh and functional. We ensure it's always up-to-date and responsive.",
    icon: CloudArrowUpIcon,
  },
  {
    name: "Web production & landing pages.",
    description:
      "Build user-friendly websites and focused landing pages for your business.",
    icon: GlobeAltIcon,
  },
  {
    name: "A/B testing & conversion optimization.",
    description:
      "Test page experiences, learn from user behavior, and improve conversion paths.",
    icon: ChartBarIcon,
  },
  {
    name: "SEO & accessibility basics.",
    description:
      "Strengthen foundational search visibility, accessibility, and cross-device usability.",
    icon: CheckCircleIcon,
  },
];

function FeatureService() {
  return (
    <div className="overflow-hidden bg-[#FBFCFD] dark:bg-[#121216] py-20 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg ">
              <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 dark:text-[#f4f4f6] sm:text-3xl">
                <span className="text-[#8A1DFF] dark:text-[#b388ff]">Top Rated</span> Services
              </p>
              <p className="mt-6 text-lg leading-8 max-sm:text-[1rem] text-gray-600 dark:text-[#b0b0c0] montserrat-font">
                Is your websites up to date? Our experts ensure design
                integrity, responsiveness, and flawless functionality. Keep your
                online presence fresh and engaging.{" "}
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 dark:text-[#b0b0c0] lg:max-w-none">
                {features.map((feature) => (
                  <div
                    key={feature.name}
                    className="relative pl-9 montserrat-font"
                  >
                    <dt className="inline font-semibold text-gray-900 dark:text-[#f4f4f6]">
                      <feature.icon
                        className="absolute left-1 top-1 h-5 w-5 text-[#8A1DFF] dark:text-[#b388ff] hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff]"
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
            srcSet={`${ui_work_small} 640w, ${ui_work_desktop} 912w, ${ui_work} 1024w`}
            sizes="(max-width: 1023px) 100vw, 50vw"
            loading="lazy"
            alt="A team reviewing a website design on a tablet"
            className="block h-auto w-full self-center rounded-xl shadow-xl ring-1 ring-gray-400/10"
            width={1024}
            height={568}
          />
        </div>
      </div>
    </div>
  );
}

export default FeatureService;
