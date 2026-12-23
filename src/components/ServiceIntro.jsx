import {
  WifiIcon,
  UsersIcon,
  GlobeAltIcon,
  CheckCircleIcon,
} from "@heroicons/react/20/solid";

const stats = [
  {
    name: "Hands-On Web Support",
    icon: <UsersIcon className="h-7 w-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Remote Expert Help",
    icon: <GlobeAltIcon className="h-7 w-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Ongoing Maintenance",
    icon: <CheckCircleIcon className="h-7 w-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Support When You Need It",
    icon: <WifiIcon className="h-7 w-7 text-[#8a1dff]/70" />,
  },
];

function ServiceIntro() {
  return (
    <div className="relative isolate overflow-hidden bg-[#dbdfe2] dark:bg-[#121216] max-sm:py-20 sm:pt-20 lg:pt-20">
      <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-200 dark:stroke-[#2b2b38] [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
        >
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="services-intro-pattern"
              width={350}
              height={350}
              patternUnits="userSpaceOnUse"
            >
              <path d="M200 0 V350 M0 200 H350" strokeWidth={1} fill="none" />
            </pattern>
          </defs>

          <rect
            fill="url(#services-intro-pattern)"
            width="100%"
            height="100%"
            strokeWidth={0}
          />
        </svg>
      </div>

      <div className="relative isolate mx-auto max-w-7xl px-6 pt-12 sm:pt-20 sm:pb-28 lg:px-44 lg:py-20">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] max-sm:text-[1.72rem] tracking-tighter font-normal text-black dark:text-[#f4f4f6]">
            Our Services
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-black dark:text-[#f4f4f6] montserrat-font">
            We take the stress out of website management. iServiceWeb
            specializes in keeping your online presence running at peak
            performance through routine maintenance, security monitoring, and
            functional updates. From design tweaks to backend optimization, we
            ensure your website stays fresh, functional, and fully aligned with
            your business goals.
          </p>
        </div>

        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-20 sm:grid-cols-2 sm:gap-8 lg:flex lg:flex-wrap">
            {stats.map((stat) => (
              <div key={stat.name} className="flex items-center">
                <span className="mr-2 shrink-0" aria-hidden="true">
                  {stat.icon}
                </span>
                <p className="max-2xl:text-base max-sm:text-sm leading-5 text-black dark:text-[#f4f4f6] montserrat-font">
                  {stat.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceIntro;
