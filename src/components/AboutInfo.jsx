import {
  ArrowsPointingInIcon,
  BoltIcon,
  LightBulbIcon,
} from "@heroicons/react/20/solid";
// import logo from "../assets/isw_logo.png";
import iswTeam320 from "../assets/isw_team_320.webp";
import iswTeam640 from "../assets/isw_team_640.webp";
import iswTeam960 from "../assets/isw_team_960.webp";
import iswTeam1280 from "../assets/isw_team_1280.webp";
import iswTeam1821 from "../assets/isw_team_1821.webp";

function AboutInfo() {
  return (
    <div className=" relative isolate overflow-hidden bg-[#FBFCFD] px-6 py-24 sm:py-32  lg:overflow-visible lg:px-0">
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
              <h1 className="lg:text-6xl md:text-[3rem] sm:text-[rem]  max-sm:text-[1.72rem] font-normal text-gray-900 leading-tight">
                Beyond the Launch
              </h1>

              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                Most people can start a website, but few have the time to
                maintain one. At iServiceWeb, we specialize in the ongoing
                updates, security, and optimization that keep your brand
                competitive.
              </p>
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                By combining professional development with ready-made digital
                products and expert tools, we ensure your online presence
                remains seamless. Our collaborative team of developers brings
                diverse expertise to every project, treating your business goals
                as our own. With years of experience in the digital ecosystem,
                we are dedicated to delivering solutions that help you stand out
                and stay ahead.
              </p>
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                We are dedicated to delivering unmatched service and producing
                results that truly matter. At iServiceWeb, we believe your
                success is our success, and we’re proud to be a trusted partner
                in your digital journey.
              </p>
            </div>
          </div>
        </div>
        <div className="md:mx-auto lg:-mt-12  lg:py-20 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1  ">
          <img
            className="max-sm:w-[14rem] max-sm:mx-auto max-md:mx-auto sm:w-[22rem] lg:w-[150%] lg:-translate-x-48 lg:max-w-none rounded-r-full border-r-2  border-r-[#8A1DFF]"
            src={iswTeam1280}
            srcSet={`${iswTeam320} 320w, ${iswTeam640} 640w, ${iswTeam960} 960w, ${iswTeam1280} 1280w, ${iswTeam1821} 1821w`}
            sizes="(max-width: 639px) 14rem, (max-width: 1023px) 22rem, 75vw"
            alt="Our Team"
            width={1821}
            height={1024}
          />
          <figcaption className="text-center text-sm  mt-2 my-8 montserrat-font text-gray-600">
            Our team at iServiceWeb delivering website solutions
          </figcaption>
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base leading-7 text-gray-700 lg:max-w-lg">
              <ul role="list" className="mt-8 space-y-8 text-gray-600">
                <p className="text-sm font-semibold  text-[#8A1DFF] mb-2 tracking-tight">
                  Why iServiceWeb ?
                </p>
                <li className="flex gap-x-3">
                  <LightBulbIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] hover:text-[#6A1FCC]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 ">
                      Innovation:
                    </strong>{" "}
                    Cutting-edge digital solutions using the latest tools and
                    technologies.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <ArrowsPointingInIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] hover:text-[#6A1FCC]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 ">
                      Client-Focus:
                    </strong>{" "}
                    Tailored solutions to meet your unique needs.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <BoltIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8A1DFF] hover:text-[#6A1FCC]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 ">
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
