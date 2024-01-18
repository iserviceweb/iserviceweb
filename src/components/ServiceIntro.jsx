import web_service_bg from "../assets/web_service_bg.png";
import {
  WifiIcon,
  UsersIcon,
  GlobeAltIcon,
  CheckCircleIcon,
} from "@heroicons/react/20/solid";

const blurbs = [
  { name: "Customized brand matching design" },
  { name: "Mobile-responsive, SEO-friendly websites" },
  { name: "Improved user experience, higher conversions" },
];

const stats = [
  { name: "Global Reach", icon: <WifiIcon className="w-8 h-8" /> },
  { name: "Expert Developers", icon: <UsersIcon className="w-8 h-8" /> },
  { name: "Remote Consultation", icon: <GlobeAltIcon className="w-8 h-8" /> },
  {
    name: "Client Satisfaction",
    icon: <CheckCircleIcon className="w-8 h-8" />,
  },
];

function ServiceIntro() {
  return (
    <>
      <div className="relative isolate overflow-hidden bg-blend-overlay  py-20 sm:py-20 lg:py-44">
        <img
          src={web_service_bg}
          alt="services background"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center"
        />
        <div
          className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
          aria-hidden="true"
        >
          <div
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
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
            className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        <div className="relative isolate px-6 pt-12 lg:py-20 sm:py-28 lg:px-44">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-white ">
              Our Services
            </h2>
            <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-300 montserrat-font">
              Our web design and development services are tailored to create
              stunning, user-friendly websites that engage your audience.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-base font-semibold leading-7 text-white sm:grid-cols-2 md:flex lg:gap-x-10 montserrat-font">
              {blurbs.map((blurb) => (
                <p key={blurb.name}>{blurb.name}</p>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap gap-8 sm:mt-20">
              {stats.map((stat) => (
                <div key={stat.name} className="flex flex-col-reverse">
                  <p className="text-base leading-7 text-gray-300 montserrat-font">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-normal leading-9 tracking-tight text-white">
                    {stat.icon}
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
