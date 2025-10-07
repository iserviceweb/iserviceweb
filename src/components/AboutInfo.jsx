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
                At iServiceWeb, we're a growing startup driven by a passion for
                innovation and a commitment to excellence in the digital realm.
                Our mission is to empower individuals and businesses to succeed
                in the ever-evolving online landscape. We collaborate with a
                network of talented freelance and contract developers who bring
                diverse expertise to every project, allowing us to stay agile
                and deliver high-quality, tailored solutions.
              </p>
              <div className="max-w-xl text-base leading-7 text-gray-700 lg:max-w-lg">
                <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                  Company Philosophy
                </h2>
                <p className="mt-6 montserrat-font">
                  At iServiceWeb, the 'I' in our name signifies much more than
                  just a letter; it represents the core philosophy that drives
                  our team. Each member of our company treats it as their own,
                  instilling a sense of individual entrepreneurial spirit and
                  ownership. We believe that this self-pride in our work is what
                  makes 'iServiceWeb' unique. It's not just a name; it's a
                  symbol of our unwavering commitment to our mission — assisting
                  individuals and businesses in establishing a strong online
                  presence. We're here to serve, empower, and help you thrive in
                  the digital world.
                </p>
              </div>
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
              <p className="montserrat-font">
                With years of experience and a profound understanding of the
                digital ecosystem, we're dedicated to delivering exceptional
                solutions that set you apart from the competition.
              </p>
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
                    We believe in staying ahead of the curve, utilizing the
                    latest tools and technologies to create cutting-edge digital
                    solutions.
                  </span>
                </li>
                <li className="flex gap-x-3">
                  <ArrowsPointingInIcon
                    className="mt-1 h-5 w-5 flex-none text-[#8a1dff]"
                    aria-hidden="true"
                  />
                  <span className="montserrat-font">
                    <strong className="font-semibold text-gray-900 zen-dots-font">
                      Client-Centric Approach:
                    </strong>{" "}
                    Our clients are at the heart of everything we do. We're
                    dedicated to understanding their unique needs and tailoring
                    solutions accordingly.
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
                    Whether you're an individual, a startup, or an established
                    enterprise, we're here to fuel your digital growth journey.
                  </span>
                </li>
              </ul>
              <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                Our Story
              </h2>
              <p className="mt-8  montserrat-font">
                With a foundation built on creativity and technical expertise,
                iServiceWeb was founded with a singular vision - to simplify the
                digital experience for our clients. Over the years, we've honed
                our skills and built a reputation for delivering top-notch
                solutions.
              </p>
              <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
                Our Commitment
              </h2>
              <p className="mt-6 montserrat-font">
                At iServiceWeb, we're committed to providing unmatched service,
                fostering collaboration, and delivering results that matter.
                Your success is our success, and we're excited to be part of
                your digital journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutInfo;
