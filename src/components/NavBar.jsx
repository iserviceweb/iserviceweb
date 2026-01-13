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
    { name: "Services", to: "/services" },
    { name: "Pricing", to: "/pricing" },
    { name: "Our Story", to: "/about" },
    { name: "Contact",to: "/connect" },
  ];

  return (
    <div>
      <header className="absolute inset-x-0 top-0 z-50">
        <div
          className={` shadow-md flex items-center lg:flex-1 justify-center bg-opacity-50 backdrop-blur-xl drop-shadow-lg ${
            isServicesPage
              ? " bg-opacity-[0.11] backdrop-blur-xl drop-shadow-lg bg-slate-500"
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
              isServicesPage ? "text-[#f5f5f5] " : "none"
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
          <div className="hidden lg:flex lg:gap-x-4 montserrat-font">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className={`text-sm font-semibold leading-6 flex items-center px-3 py-1 rounded-md transition-all ${
                  item.name === "Contact"
                    ? "bg-[#8A1DFF] text-white rounded-md hover:bg-[#6A1FCC] hover:scale-105 shadow-lg transition-all"
                    : isServicesPage
                    ? "text-white hover:text-slate-300 hover:drop-shadow-lg hover:scale-105 shadow-white active:text-slate-400 focus:underline underline-offset-2"
                    : "text-gray-900 hover:text-slate-600 hover:drop-shadow-lg hover:scale-105 shadow-black active:bg-transparent focus:underline underline-offset-2"
                }
      `}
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
