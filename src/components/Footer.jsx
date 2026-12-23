import { Link } from "react-router-dom";
import icon from "../assets/isw_icon_small.webp";
import ThemeToggle from "./ThemeToggle";

const LINK_CLASS =
  "text-sm text-gray-600 dark:text-[#b0b0c0] transition-colors hover:text-[#5A00CC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 rounded-sm";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200/80 dark:border-[#2b2b38] bg-[#F7F7FA] dark:bg-[#16161d] montserrat-font">
      <div className="mx-auto w-full max-w-screen-xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2"
              aria-label="iServiceWeb home"
            >
              <img src={icon} className="h-7 w-7" alt="" />
              <span className="zen-dots-font text-base tracking-wide text-gray-900 dark:text-[#f4f4f6]">
                iserviceweb
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-600 dark:text-[#b0b0c0]">
              Ongoing website maintenance, technical support, and custom web
              production to keep your site secure, fast, and up to date.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="mailto:support@iserviceweb.io"
                className="font-medium text-gray-900 dark:text-[#f4f4f6] transition-colors hover:text-[#5A00CC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 rounded-sm"
              >
                support@iserviceweb.io
              </a>
              <Link
                to="/connect?service=free-consultation"
                className="inline-flex items-center font-medium text-[#5A00CC] dark:text-[#c9a6ff] transition-colors hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 rounded-sm"
              >
                Book a free consultation
                <span aria-hidden="true" className="ml-1">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7"
          >
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-[#f4f4f6]">
                Company
              </h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/about" className={LINK_CLASS}>
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/case-study" className={LINK_CLASS}>
                    Case Study
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className={LINK_CLASS}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className={LINK_CLASS}>
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-[#f4f4f6]">
                Services
              </h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/services" className={LINK_CLASS}>
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className={LINK_CLASS}>
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    to="/service-scope"
                    className="text-sm font-medium text-[#5A00CC] dark:text-[#c9a6ff] transition-colors hover:text-[#6A1FCC] dark:hover:text-[#d9c2ff] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 rounded-sm"
                  >
                    Service Scope
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 dark:text-[#f4f4f6]">
                Support
              </h2>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link to="/faq" className={LINK_CLASS}>
                    FAQ{" "}
                    <span className="faq-ai-gradient faq-ai-nav-label font-semibold">
                      AI
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to="/connect" className={LINK_CLASS}>
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/connect?service=custom-website"
                    className={LINK_CLASS}
                  >
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-200/80 dark:border-[#2b2b38] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-600 dark:text-[#b0b0c0] sm:text-sm">
            &copy; {currentYear}{" "}
            <Link
              to="/"
              className="bg-gradient-to-r from-[#8A1DFF] to-[#6A1FCC] bg-clip-text font-medium text-transparent hover:from-[#6A1FCC] hover:to-[#4A0FAF] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 rounded-sm"
            >
              iserviceweb
            </Link>
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <ThemeToggle />
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/company/iserviceweb"
              className="inline-flex items-center gap-2 rounded-sm text-xs text-gray-600 dark:text-[#b0b0c0] transition-colors hover:text-[#5A00CC] dark:hover:text-[#d9c2ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 sm:text-sm"
              aria-label="Follow iServiceWeb on LinkedIn"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>
                Follow us on{" "}
                <span className="bg-gradient-to-r from-[#8A1DFF] to-[#6A1FCC] bg-clip-text font-medium italic text-transparent">
                  LinkedIn
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
