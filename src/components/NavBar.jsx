import { Link, useLocation } from "react-router-dom";
import logo from "../assets/isw_icon.png";
import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function NavBar() {
  const [bannerVisible, setBannerVisible] = useState(true);

  // const handleCloseBanner = () => {
  //   setBannerVisible(false);
  // };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  let location = useLocation();
  const isServicesPage = location.pathname === "/services";

  const NAV_LINKS = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services" },
    // { name: "Request Service", to: "/connect" },
    // { name: "Consultation", to: "/connect" },
    { name: "Pricing", to: "/pricing" },
  ];

  return (
    <div>
      <header className="absolute inset-x-0 top-0 z-50">
        {/* <div
          className={`relative isolate flex items-center ${
            bannerVisible ? "flex" : "hidden"
          }  sm:flex-row gap-x-6 overflow-hidden bg-gray-50 px-6 py-2.5 sm:px-3.5 sm:before:flex-1`}
        >
          <div
            className="absolute left-[max(-7rem,calc(50%-52rem))] top-1/2 -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            aria-hidden="true"
          >
            <div
              className="aspect-[577/310] w-[36.0625rem] bg-gradient-to-r from-[#ff80b5] to-[#9089fc] opacity-30"
              style={{
                clipPath:
                  "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
              }}
            />
          </div>
          <div
            className="absolute left-[max(45rem,calc(50%+8rem))] top-1/2 -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            aria-hidden="true"
          >
            <div
              className="aspect-[577/310] w-[36.0625rem] bg-gradient-to-r from-[#ff80b5] to-[#9089fc] opacity-30"
              style={{
                clipPath:
                  "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
              }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-sm leading-6 text-gray-900 max-sm:hidden">
              Book your free web consultation
            </p>
            <Link
              to="/connect"
              className="flex-none rounded-full bg-gray-900 px-3.5 py-1 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            >
              Schedule now <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="flex flex-1 justify-end">
            <button
              onClick={handleCloseBanner}
              type="button"
              className="-m-3 p-3 focus-visible:outline-offset-[-4px]"
            >
              <span className="sr-only">Dismiss</span>
              <XMarkIcon className="h-5 w-5 text-gray-900" aria-hidden="true" />
            </button>
          </div>
        </div> */}
        <div
          className={` shadow-md flex items-center lg:flex-1 justify-center bg-opacity-50 backdrop-blur-xl drop-shadow-lg ${
            isServicesPage
              ? " bg-opacity-[0.11] backdrop-blur-xl drop-shadow-lg bg-slate-200"
              : "none"
          }`}
        >
          <span className="sr-only">company logo</span>
          <Link to="/" className="-m-1.5 p-1.5">
            <img
              className={`max-sm:h-6 max-sm:w-6 h-8 w-8 ${
                isServicesPage ? "rounded-full" : "none"
              }`}
              src={logo}
              alt="iserviceweb logo"
            />
          </Link>
          <h1
            className={`p-2 max-sm:text-lg text-2xl text-center text-[#030303] montserrat-font font-bold ${
              isServicesPage ? "text-white " : "none"
            }`}
          >
            iserviceweb
          </h1>
        </div>
        <nav
          className="flex items-center justify-between p-6 lg:px-8"
          aria-label="Global"
        >
          {/* ! ⚠️ div below keeps hamburger menu on rightside ! dont remove */}
          <div className="flex lg:flex-1"></div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon
                aria-hidden="true"
                className={`h-6 w-6 ${
                  isServicesPage ? "text-white" : "text-base"
                }`}
              />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12 montserrat-font  ">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className={`text-sm font-semibold leading-6 ${
                  isServicesPage
                    ? "text-white rounded-md p-1 hover:text-slate-300 hover:drop-shadow-lg hover:scale-105 shadow-white active:text-slate-400 focus:underline active underline-offset-2"
                    : "text-gray-900 rounded-md p-1 hover:text-slate-600 hover:drop-shadow-lg hover:scale-105 shadow-black active:bg-transparent focus:underline active underline-offset-2"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            {/* <a
              to="#"
              className="text-sm font-semibold leading-6 text-gray-900"
            >
              Log in <span aria-hidden="true">&rarr;</span>
            </a> */}
          </div>
        </nav>

        <Dialog
          as="div"
          className="lg:hidden"
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-50" />
          <Dialog.Panel
            className={` bg-opacity-[0.11] backdrop-blur-xl drop-shadow-lg bg-slate-200 fixed max-w-[85%] inset-y-0 right-0 z-50 w-full overflow-y-auto px-6 py-6 sm:max-w-sm  ${
              isServicesPage ? "text-white " : "none"
            }`}
          >
            <div className="flex items-center justify-between">
              <a to="/" className="-m-1.5 p-1.5">
                <div className="flex justify-between items-center ">
                  <span className="sr-only">Your Company</span>
                  <img
                    className="max-sm:h-6 max-sm:w-6 h-8 w-8"
                    src={logo}
                    alt="iserviceweb logo"
                  />
                  <span className="px-2">iserviceweb</span>
                </div>
              </a>
              <button
                type="button"
                className={`-m-2.5 rounded-md p-1.5 text-gray-700 ${
                  isServicesPage ? "text-white" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6 montserrat-font">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100 ${
                        isServicesPage ? "text-white hover:bg-gray-600" : ""
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                {/* <div className="py-6">
                  <a
                    to="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Log in
                  </a>
                </div> */}
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>
    </div>
  );
}

export default NavBar;
