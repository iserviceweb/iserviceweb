import { Link, useLocation } from "react-router-dom";
import logo from "../assets/isw_icon.png";
import { useRef, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon } from "@heroicons/react/24/outline";

function NavBar() {
  const [bannerVisible, setBannerVisible] = useState(true);

  // const handleCloseBanner = () => {
  //   setBannerVisible(false);
  // };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef(null);
  const [mobileMenuButtonPosition, setMobileMenuButtonPosition] = useState(null);
  const [headerContentWidth, setHeaderContentWidth] = useState(null);
  let location = useLocation();
  const isServicesPage = location.pathname === "/services";

  const openMobileMenu = () => {
    const buttonBounds = mobileMenuButtonRef.current.getBoundingClientRect();
    setMobileMenuButtonPosition({
      top: buttonBounds.top,
      left: buttonBounds.left,
    });
    setHeaderContentWidth(document.documentElement.clientWidth);
    setMobileMenuOpen(true);
  };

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
          className={`relative flex items-center justify-center bg-opacity-50 py-2 backdrop-blur-xl lg:flex-1 ${
            isServicesPage
              ? " bg-opacity-[0.11] backdrop-blur-xl drop-shadow-lg"
              : "none"
          }`}
          style={
            mobileMenuOpen && headerContentWidth !== null
              ? { width: `${headerContentWidth}px` }
              : undefined
          }
        >
          <span className="sr-only">iserviceweb</span>
          <Link to="/" className="-m-1.5 p-1.5">
            <img
              className={`max-sm:h-6 max-sm:w-6 h-8 w-8 ${
                isServicesPage ? "rounded-full" : "none"
              }`}
              src={logo}
              alt="iserviceweb"
            />
          </Link>
          <h1
            className={`p-2 max-sm:text-lg text-2xl text-center text-[#030303] montserrat-font font-bold ${
              isServicesPage ? "none " : "none"
            }`}
          >
            iserviceweb
          </h1>
          <button
            ref={mobileMenuButtonRef}
            type="button"
            className={`absolute right-4 top-1/2 mt-1 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-300/60 bg-gray-200/50 text-gray-700 transition-colors hover:bg-gray-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] lg:hidden ${
              mobileMenuOpen ? "invisible" : ""
            }`}
            aria-hidden={mobileMenuOpen}
            aria-expanded={mobileMenuOpen}
            onClick={openMobileMenu}
          >
            <span className="sr-only">
              {mobileMenuOpen ? "Close main menu" : "Open main menu"}
            </span>
            <Bars3Icon
              aria-hidden="true"
              className={`h-6 w-6 ${
                isServicesPage ? "text-gray-900" : "text-base"
              }`}
            />
          </button>
        </div>
        <nav
          className="flex items-center justify-between px-4 py-0 lg:px-8 lg:py-6"
          aria-label="Global"
        >
          <div className="flex lg:flex-1"></div>
          <div className="hidden lg:flex lg:gap-x-4 montserrat-font">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className={`text-sm font-semibold leading-6 flex items-center px-3 py-1 rounded-md transition-all ${
                  item.name === "Contact"
                    ? "bg-[#8A1DFF] text-white rounded-md hover:bg-[#6A1FCC] hover:scale-105 shadow-lg transition-all"
                    : isServicesPage
                      ? "text-gray-900 hover:text-slate-700 hover:drop-shadow-lg hover:scale-105 shadow-black active:text-transparent focus:underline underline-offset-2"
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
          <div className="fixed inset-x-0 bottom-0 top-[60px] z-50" />
          {mobileMenuOpen && (
            <button
              type="button"
              aria-label="Close main menu"
              style={{
                top: `${mobileMenuButtonPosition.top}px`,
                left: `${mobileMenuButtonPosition.left}px`,
              }}
              className="fixed z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300/60 bg-gray-200/50 text-gray-700 transition-colors hover:bg-gray-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
          <Dialog.Panel
            className={`bg-opacity-[0.11] backdrop-blur-xl drop-shadow-lg bg-slate-200 fixed max-w-[85%] max-h-[calc(100dvh-5rem)] top-16 right-4 z-50 w-full overflow-y-auto rounded-2xl px-6 py-3 sm:max-w-sm ${
              isServicesPage ? "text-gray-900 " : "none"
            }`}
          >
            <div className="flow-root">
              <div className="-my-1 divide-y divide-gray-500/10">
                <div className="space-y-2 py-1 montserrat-font">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100 ${
                        isServicesPage ? "text-gray-900 hover:bg-gray-100" : ""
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
