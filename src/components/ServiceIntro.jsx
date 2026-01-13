// import web_service_bg from "../assets/web_service_bg.png";
import {
  WifiIcon,
  UsersIcon,
  GlobeAltIcon,
  CheckCircleIcon,
} from "@heroicons/react/20/solid";


const stats = [
  {
    name: "Hands-On Web Support",
    icon: <UsersIcon className="w-7 h-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Remote Expert Help",
    icon: <GlobeAltIcon className="w-7 h-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Ongoing Maintenance",
    icon: <CheckCircleIcon className="w-7 h-7 text-[#8a1dff]/70" />,
  },
  {
    name: "Support When You Need It",
    icon: <WifiIcon className="w-7 h-7 text-[#8a1dff]/70" />,
  },
];

function ServiceIntro() {
  return (
    <>
      <div className="relative isolate overflow-hidden  max-sm:py-20 sm:pt-20 lg:pt-44 inset-0 bg-[#dbdfe2]">
        
        {/* <img
          src={web_service_bg}
          alt="services background"
          className="absolute inset-0 -z-10 h-full  w-full object-cover object-right md:object-center"
        /> */}
        {/* <div
          className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
          aria-hidden="true"
        >
          <div
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>
        <div
          className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
          aria-hidden="true"
        >
          <div
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#F2E9FF] to-[#8A1DFF] opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div> */}
        <div className="absolute inset-0 -z-10 w-full h-full  overflow-hidden">
          <svg
            aria-hidden="true"
            className="absolute top-0 left-[max(50%,25rem)] h-[64rem] w-[128rem] -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-200"
          >
            <defs>
              <pattern
                x="50%"
                y={-1}
                id="service-scope-pattern"
                width={350}
                height={350}
                patternUnits="userSpaceOnUse"
              >
                <path d="M200 0 V350 M0 200 H350" strokeWidth={1} fill="none" />
              </pattern>
            </defs>

            <rect
              fill="url(#service-scope-pattern)"
              width="100%"
              height="100%"
              strokeWidth={0}
            />
          </svg>
        </div>

        <div className="relative isolate px-6 pt-12 lg:py-20 sm:py-28 lg:px-44">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-black ">
              Our Services
            </h2>
            <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-black montserrat-font">
              We take the stress out of website management. iServiceWeb
              specializes in keeping your online presence running at peak
              performance through routine maintenance, security monitoring, and
              functional updates. From design tweaks to backend optimization, we
              ensure your website stays fresh, functional, and fully aligned
              with your business goals.
            </p>
          </div>
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="mt-8 flex  max-sm:flex-col gap-8 sm:mt-20 ">
              {stats.map((stat) => (
                <div key={stat.name} className="flex  items-center">
                  <p className="mr-2 text-gray-300 ">{stat.icon}</p>
                  <p className="max-2xl:text-base max-sm:text-sm leading-5 text-black montserrat-font">
                    {stat.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServiceIntro;