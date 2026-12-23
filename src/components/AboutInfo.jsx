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
    <div className="relative isolate overflow-hidden bg-[#FBFCFD] dark:bg-[#121216]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          className="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-200 dark:stroke-[#2b2b38] [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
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
          <svg x="50%" y={-1} className="overflow-visible fill-gray-50 dark:fill-[#18181f]">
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

      <section className="bg-[#E2F8FC]/60 dark:bg-[#121216]/60 px-6 pb-16 pt-24 text-center sm:pb-20 sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-tight text-[#8A1DFF] dark:text-[#b388ff]">
            About iServiceWeb
          </p>
          <h1 className="text-[1.72rem] font-normal leading-tight text-gray-900 dark:text-[#f4f4f6] sm:text-[2rem] md:text-[3rem] lg:text-6xl">
            Beyond the Launch
          </h1>
          <p className="montserrat-font mt-6 text-lg leading-8 text-gray-600 dark:text-[#b0b0c0] max-sm:text-[1rem]">
            Most businesses need more than a successful launch. They need a
            website that stays current, secure, and useful as their needs
            change. iServiceWeb provides monthly maintenance and technical
            support to help keep sites dependable.
          </p>
          <p className="montserrat-font mt-4 text-lg leading-8 text-gray-600 dark:text-[#b0b0c0] max-sm:text-[1rem]">
            For needs beyond routine care, we take on standalone projects for
            subscribed and non-subscribed clients—from custom builds, redesigns,
            and landing pages to interactive features and targeted optimization
            or SEO. We work with each client to understand their goals, agree on
            scope, and choose practical next steps.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="about-services-title"
        className="px-6 pb-16 pt-10 sm:pb-20 sm:pt-12 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-12 gap-y-12 lg:grid-cols-2">
          <div>
            <h2
              id="about-services-title"
              className="mb-6 text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl"
            >
              Our core services
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 dark:border-[#2b2b38] bg-white/80 dark:bg-[#18181f]/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2E9FF] dark:bg-[#1d1d26] text-[#5A00CC] dark:text-[#c9a6ff]">
                  <BoltIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="montserrat-font mt-4 text-lg font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Ongoing website care
                </h3>
                <p className="montserrat-font mt-2 text-sm leading-6 text-gray-700 dark:text-[#d4d4de]">
                  Monthly maintenance for updates, security, performance, and
                  technical support.
                </p>
              </div>

              <div className="rounded-2xl border border-[#8A1DFF]/20 bg-gradient-to-br from-[#E2F8FC] to-[#F2E9FF] p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 dark:bg-[#18181f]/80 text-[#5A00CC] dark:text-[#c9a6ff]">
                  <LightBulbIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="montserrat-font mt-4 text-lg font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Standalone projects
                </h3>
                <p className="montserrat-font mt-2 text-sm leading-6 text-gray-700 dark:text-[#d4d4de]">
                  Custom builds, redesigns, landing pages, interactive features,
                  and targeted optimization or SEO—for subscribed and
                  non-subscribed clients.
                </p>
              </div>
            </div>

            <p className="montserrat-font mt-6 text-base leading-7 text-gray-700 dark:text-[#d4d4de]">
              From ongoing care to a focused build, we work collaboratively and
              shape each engagement around your goals.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                to="/service-scope"
                className="montserrat-font flex h-11 w-full items-center justify-center rounded-md bg-[#8A1DFF] px-4 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#6A1FCC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
              >
                Explore services
              </Link>
              <Link
                to="/case-study"
                className="montserrat-font flex h-11 w-full items-center justify-center rounded-md border border-[#8A1DFF]/40 dark:border-[#8A1DFF]/55 bg-white dark:bg-[#18181f] px-4 text-center text-sm font-semibold text-[#5A00CC] dark:text-[#c9a6ff] transition hover:bg-[#F4EEFF] dark:hover:bg-[#2a2140] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
              >
                See a case study
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-2xl lg:max-w-none">
            <img
              className="aspect-[3/2] w-full rounded-xl object-cover object-right shadow-xl ring-1 ring-gray-400/10"
              src={iswTeam1280}
              srcSet={`${iswTeam320} 320w, ${iswTeam640} 640w, ${iswTeam960} 960w, ${iswTeam1280} 1280w, ${iswTeam1821} 1821w`}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 45vw"
              alt="Our Team"
              width={1821}
              height={1024}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-white/70 dark:bg-[#16161d]/70 px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl">
            Why iServiceWeb?
          </h2>
          <ul
            role="list"
            className="mt-8 grid gap-8 text-gray-600 dark:text-[#b0b0c0] md:grid-cols-3"
          >
            <li className="flex gap-x-3">
              <LightBulbIcon
                className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] dark:text-[#b388ff]"
                aria-hidden="true"
              />
              <span className="montserrat-font">
                <strong className="font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Innovation:
                </strong>{" "}
                Cutting-edge digital solutions using the latest tools and
                technologies.
              </span>
            </li>
            <li className="flex gap-x-3">
              <ArrowsPointingInIcon
                className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] dark:text-[#b388ff]"
                aria-hidden="true"
              />
              <span className="montserrat-font">
                <strong className="font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Client-Focus:
                </strong>{" "}
                Tailored solutions to meet your unique needs.
              </span>
            </li>
            <li className="flex gap-x-3">
              <BoltIcon
                className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] dark:text-[#b388ff]"
                aria-hidden="true"
              />
              <span className="montserrat-font">
                <strong className="font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  Empowering Growth:
                </strong>{" "}
                Solutions and resources designed to help you succeed and scale.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default AboutInfo;
