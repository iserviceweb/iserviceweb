import icon from "../assets/isw_icon.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900">
      <div className="mx-auto w-full max-w-screen-xl p-8 lg:py-8">
        <div className="md:flex md:justify-between sm:justify-evenly">
          <div className="mb-6 md:mb-0">
            <a href="/" className="flex items-center">
              <img src={icon} className="h-8 w-8 mr-1" alt="iserviceweb Logo" />
              <span className="self-center text-xl max-sm:text-[1.2rem] font-semibold whitespace-nowrap dark:text-white">
                iserviceweb
              </span>
            </a>
          </div>
          <div className="lg:text-base sm:text-sm md:justify-end grid grid-cols-2  gap-8 sm:gap-6 sm:grid-cols-4 montserrat-font max-sm:text-[.879rem]">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Company
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/about" className="hover:underline">
                    About Us
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/services" className="hover:underline">
                    Services
                  </Link>
                </li>
                <li className="mb-4">
                  <Link to="/requests" className="hover:underline">
                    Requests
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Contact Us
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a
                    href="mailto:info@iservicewebsites.com"
                    title="Contact via Email"
                    alt="Contact via Email"
                    className="hover:underline"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+16465358422"
                    className="hover:underline"
                    title="Click to Call"
                    alt="Click to Call"
                  >
                    Phone
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Hours
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <p>Monday - Friday </p>
                </li>
                <li>
                  <p > 8AM - 5PM EST</p>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Legal
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/privacy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:underline">
                    Terms & Services
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between montserrat-font">
          <span className="text-sm max-sm:text-[.7rem] text-gray-500 sm:text-center dark:text-gray-400">
            © 2023{" "}
            <a href="/" className="hover:underline">
              iserviceweb™
            </a>
            . All Rights Reserved.
          </span>
          {/* Social Icons */}
          <a target="_blank"
            href="https://www.linkedin.com/company/iserviceweb"
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              >
              <path
                d="M22,0H2A2,2,0,0,0,0,2V22a2,2,0,0,0,2,2H22a2,2,0,0,0,2-2V2A2,2,0,0,0,22,0ZM7.26,20H4V9.24H7.26ZM5.63,8.06a2.38,2.38,0,1,1,2.39-2.38A2.38,2.38,0,0,1,5.63,8.06ZM19.35,20H16.1V14.68c0-1.33-.47-2.24-1.66-2.24a1.75,1.75,0,0,0-1.66,1.2,2.17,2.17,0,0,0-.07.78V20H9V9.24h3.08v1.33h.05c.41-.78,1.42-1.6,3.08-1.6,3.3,0,3.92,2.17,3.92,5V20Z"
              />
              </svg>
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
