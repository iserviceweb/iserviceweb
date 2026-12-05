import icon from "../assets/isw_icon_small.webp";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Footer() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 640);
  const dynamicDate = new Date().getFullYear();

  useEffect(() => {
    const checkWindowSize = () => {
      setIsMobile(window.innerWidth <= 640); // Adjust the breakpoint as needed
    };
    // Initial check
    checkWindowSize();
    // Listen for window resize
    window.addEventListener("resize", checkWindowSize);
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", checkWindowSize);
    };
  }, []);

  return (
    <footer className="bg-[#FBFCFD] dark:bg-gray-900">
      <div className="mx-auto w-full max-w-screen-xl max-sm:p-6 p-8 lg:py-8">
        <div className="md:flex md:justify-evenly sm:justify-evenly">
          <div className="mb-6 md:mb-0">
            <a href="/" className="flex items-center" title="iserviceweb">
              <img src={icon} className="h-6 w-6 mr-1" alt="iserviceweb" />
            </a>
          </div>
          <div className="lg:text-base sm:text-sm grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-4 montserrat-font max-sm:text-[.879rem]">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Company
              </h2>
              <ul className=" text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/about" className="hover:underline">
                    Our Story
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/case-study" className="hover:underline">
                    Case Study
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/privacy" className="hover:underline">
                    {isMobile ? <p>Privacy</p> : <p> Privacy Policy</p>}
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/terms" className="hover:underline">
                    {isMobile ? <p>Terms</p> : <p>Terms of Service</p>}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Services
              </h2>
              <ul className=" text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/pricing" className="hover:underline">
                    Pricing
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/services" className="hover:underline">
                    Services
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    to="/service-scope"
                    className="hover:underline  text-[#8833FF] dark:text-[#B980FF]"
                  >
                    Service Scope
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Support
              </h2>
              <ul className=" text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/faq" className="hover:underline">
                    FAQ
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/connect" className="hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Hours
              </h2>
              <ul className=" text-gray-800 dark:text-gray-200 font-medium">
                <li className="mb-4">
                  {isMobile ? <p>Weekdays</p> : <p>Monday - Friday</p>}
                </li>
                <li>
                  <p>
                    {" "}
                    8am - 5pm{" "}
                    <span>
                      <abbr
                        className="no-underline"
                        title="New York, Eastern Standard time"
                      >
                        (UTC‑5)
                      </abbr>
                    </span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className=" sm:flex max-sm:flex sm:items-center sm:justify-between max-sm:justify-between montserrat-font ">
          <span className="max-sm:flex max-sm:flex-wrap  text-sm max-sm:text-[.7rem] text-gray-500 sm:text-center dark:text-gray-400">
            © {dynamicDate} {"  "}
            <Link
              to="/"
              className=" ml-1 bg-clip-text text-transparent bg-gradient-to-r from-[#8A1DFF] to-[#6A1FCC] hover:from-[#6A1FCC] hover:to-[#4A0FAF] hover:underline"
            >
              {" "}
              iserviceweb.
            </Link>{" "}
            All Rights Reserved.
          </span>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.linkedin.com/company/iserviceweb"
            className="text-gray-700 dark:text-gray-300 text-sm max-sm:text-[.7rem]"
          >
            follow us on{" "}
            <span className="italic text-transparent inline-block montserrat-font bg-clip-text bg-gradient-to-r from-[#8A1DFF] to-[#6A1FCC] hover:from-[#6A1FCC] hover:to-[#4A0FAF]">
              LinkedIn
            </span>
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
