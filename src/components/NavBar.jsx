import React from "react";
// import { Link } from "react-router-dom";
// import About from "../pages/About";
// import Technology from "../pages/Technology";
// import Contact from "../pages/Contact";
import company_logo from "../assets/isw_icon.png"
import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NAV_LINKS = [
    { name: "Home", path: "/", component: "" },
    { name: "Services", path: "/services", component: "" },
    { name: "About Us", path: "/about", component: "" },
    { name: "Contact", path: "/contact", component: "" },
    { name: "Request Service", path: "request-service", component: "" },
    { name: "Testimonials", path: "/testimonials", component: "" },
    { name: "Blogs", path: "/blogs", component: "" },
    { name: "FAQ", path: "/faq", component: "" },
    { name: "Privacy Policy", path: "/privacy-policy", component: "" },
  ];

  return (
    // <div className="bg-slate-500 w-full p-3 flex justify-evenly border-2 border-red-400">
    //   {NAV_LINKS.map((link) => {
    //     return (
    //       <Link to={link.path} key={link.id}>
    //        {link.name}
    //       </Link>

    //     );
    //   })}

    // </div>

    <div className="bg-white ">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="flex lg:flex-1 justify-center bg-[#3ab3ff5a]">
          <span className="sr-only">company logo</span>
          <a href="/" className="-m-1.5 p-1.5">
            <img
              className="h-[3rem] w-auto"
              src={company_logo}
              alt="iserviceweb logo"
            />
          </a>
          <h1 className="p-2 max-sm:text-xl text-2xl text-center font-bold text-[#030303]">
            Welcome to iserviceweb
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
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12 font-[montserrat]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            {/* <a
              href="#"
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
          <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  className="h-[3rem] w-auto"
                  src={company_logo}
                  alt="iserviceweb logo"
                />
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6 font-[montserrat]">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  {/* <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Log in
                  </a> */}
                </div>
              </div>
            </div>
          </Dialog.Panel>
        </Dialog>
      </header>
    </div>
  );
}

export default NavBar;
