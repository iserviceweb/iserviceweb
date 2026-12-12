import {
  ArrowsPointingInIcon,
  BoltIcon,
  LightBulbIcon,
} from "@heroicons/react/20/solid";
import { Link } from "react-router-dom";
import iswTeam320 from "../assets/isw_team_320.webp";
import iswTeam640 from "../assets/isw_team_640.webp";
import iswTeam960 from "../assets/isw_team_960.webp";
import iswTeam1280 from "../assets/isw_team_1280.webp";
import iswTeam1821 from "../assets/isw_team_1821.webp";

function AboutInfo() {
  return (
    <div className=" relative isolate overflow-hidden bg-[#FBFCFD] px-6 py-24 sm:py-32 lg:px-0">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          className="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-200 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="e813992c-7d03-4cc4-a2bd-151760b470a0"
              width={200}
              height={200}
              x="50%"
              y={-1}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
            <path
              d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z M499.5 400h201v201h-201Z M-300.5 600h201v201h-201Z"
              strokeWidth={0}
            />
          </svg>
          <rect
            width="100%"
            height="100%"
            strokeWidth={0}
            fill="url(#e813992c-7d03-4cc4-a2bd-151760b470a0)"
          />
        </svg>
      </div>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg relative isolate  pt-12  lg:px-2 ">
              <p className="text-sm font-semibold text-[#8A1DFF] mb-2 tracking-tight">
                About iServiceWeb
              </p>
              <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem]  max-sm:text-[1.72rem] font-normal text-gray-900 leading-tight">
                Beyond the Launch
              </h1>

              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                Most businesses need more than a successful launch. iServiceWeb
                helps keep websites secure, current, and performing well—and
                helps clients build what comes next.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2E9FF] text-[#5A00CC]">
                    <BoltIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-gray-900 montserrat-font">
                    Ongoing website care
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-700 montserrat-font">
                    Monthly maintenance for updates, security, performance, and
                    technical support.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#8A1DFF]/20 bg-gradient-to-br from-[#E2F8FC] to-[#F2E9FF] p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-[#5A00CC]">
                    <LightBulbIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-gray-900 montserrat-font">
                    Standalone projects
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-700 montserrat-font">
                    Custom builds, redesigns, landing pages, interactive
                    features, and targeted optimization or SEO—for subscribed
                    and non-subscribed clients.
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-7 text-gray-700 montserrat-font">
                From ongoing care to a focused build, we work collaboratively
                and shape each engagement around your goals.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/service-scope"
                  className="inline-flex items-center rounded-md bg-[#8A1DFF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6A1FCC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF] montserrat-font"
                >
                  Explore services
                </Link>
                <Link
                  to="/case-study"
                  className="inline-flex items-center rounded-md border border-[#8A1DFF]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#5A00CC] transition hover:bg-[#F4EEFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF] montserrat-font"
                >
                  See a case study
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="md:mx-auto lg:mt-24 lg:py-20 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <img
            className="max-sm:w-[14rem] max-sm:mx-auto max-md:mx-auto sm:w-[22rem] lg:w-[150%] lg:-translate-x-48 lg:max-w-none rounded-xl"
            src={iswTeam1280}
            srcSet={`${iswTeam320} 320w, ${iswTeam640} 640w, ${iswTeam960} 960w, ${iswTeam1280} 1280w, ${iswTeam1821} 1821w`}
            sizes="(max-width: 639px) 14rem, (max-width: 1023px) 22rem, 75vw"
            alt="Our Team"
            width={1821}
            height={1024}
          />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base leading-7 text-gray-700 lg:max-w-lg">
              <h2 className="text-sm font-semibold text-[#8A1DFF] mb-2 tracking-tight">
                Why iServiceWeb?
              </h2>
              <ul role="list" className="mt-8 space-y-8 text-gray-600">
                <li className="flex gap-x-3">
                  <LightBulbIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900">
                      Innovation:
                    </strong>{" "}
                    Cutting-edge digital solutions using the latest tools and
                    technologies.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <ArrowsPointingInIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900">
                      Client-Focus:
                    </strong>{" "}
                    Tailored solutions to meet your unique needs.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <BoltIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900">
                      Empowering Growth:
                    </strong>{" "}
                    Solutions and resources designed to help you succeed and
                    scale.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutInfo;
