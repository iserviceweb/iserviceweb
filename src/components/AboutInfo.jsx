import {
  ArrowsPointingInIcon,
  BoltIcon,
  LightBulbIcon,
} from "@heroicons/react/20/solid";
import logo from "../assets/isw_logo.png";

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
              <p className="text-sm font-semibold  text-[#8a1dff] mb-2">
                About iserviceweb
              </p>
              <h1 className="lg:text-6xl md:text-[3rem] sm:text-[rem]  max-sm:text-[1.72rem] font-normal text-gray-900 leading-tight">
                Striving Excellence
              </h1>

              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                At iServiceWeb, we help individuals and businesses succeed
                online. Today, it’s easier than ever to launch a website using
                platforms like Wix, Squarespace, Shopify, or WordPress—but few
                consider the ongoing updates, maintenance, and improvements
                required to stay effective. That’s where we come in.
              </p>
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                We combine professional web development with practical digital
                products, ready-made templates, and curated recommended tools to
                save you time and keep your site running smoothly.
              </p>
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                Our team of freelance and contract developers brings diverse
                expertise to every project, ensuring high-quality, tailored
                solutions. We approach each project with entrepreneurial
                ownership, blending creativity and technical skill to help
                clients thrive online.
              </p>
              {/* <div className="max-w-xl text-base leading-7 text-gray-700 lg:max-w-lg">
                <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                  Company Philosophy
                </h2>
                <p className="mt-6 montserrat-font">
                  At iServiceWeb, the "I" in our name represents more than just
                  a letter—it reflects the philosophy that drives our team. Each
                  member approaches every project with entrepreneurial ownership
                  and pride, ensuring that every solution we deliver is crafted
                  with care and attention to detail. This commitment to quality
                  and accountability is what makes iServiceWeb unique: we’re not
                  just building websites—we’re helping clients thrive online.
                </p>
              </div> */}
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                With years of experience and a profound understanding of the
                digital ecosystem, we're dedicated to delivering exceptional
                solutions that set you apart from the competition.
              </p>
            </div>
          </div>
        </div>
        <div className="md:mx-auto  lg:-mt-12  lg:py-20 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1  ">
          <img
            className="max-sm:w-[14rem] max-sm:mx-auto max-md:mx-auto sm:w-[22rem] rounded-full shadow-lg lg:w-[90%] lg:max-w-none bg-opacity-[0.11] backdrop-blur-3xl drop-shadow-2xl bg-slate-200"
            src={logo}
            alt="company logo"
          />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="max-w-xl text-base leading-7 text-gray-700 lg:max-w-lg">
              <ul role="list" className="mt-8 space-y-8 text-gray-600">
                <p className="text-sm font-semibold  text-[#8a1dff]">
                  Why iserviceWeb ?
                </p>
                <li className="flex gap-x-3">
                  <LightBulbIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8a1dff]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 zen-dots-font">
                      Innovation:
                    </strong>{" "}
                    Cutting-edge digital solutions using the latest tools and
                    technologies.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <ArrowsPointingInIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8a1dff]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 zen-dots-font">
                      Client-Focus:
                    </strong>{" "}
                    Tailored solutions to meet your unique needs.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <BoltIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8a1dff]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 zen-dots-font">
                      Empowering Growth:
                    </strong>{" "}
                    Solutions and resources designed to help you succeed and
                    scale.
                  </span>
                </li>
              </ul>
              {/* <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                Our Story
              </h2>
              <p className="mt-8  montserrat-font">
                Founded with a vision to simplify the digital experience,
                iServiceWeb blends creativity with technical expertise. Over the
                years, we’ve built a reputation for delivering top-notch,
                reliable solutions that help clients stand out in the digital
                world.
              </p>
              <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                Our Commitment
              </h2> */}
              <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
                At iServiceWeb, we’re dedicated to delivering unmatched service,
                fostering collaboration, and producing results that truly
                matter. Your success is our success, and we’re proud to be part
                of your digital journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutInfo;
