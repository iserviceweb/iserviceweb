import { j as e, L as s } from "./index-45734da0.js";
import { i as a } from "./isw_icon-06fc11d8.js";
function i() {
  return e.jsx("footer", {
    className: "bg-white dark:bg-gray-900",
    children: e.jsxs("div", {
      className: "mx-auto w-full max-w-screen-xl max-sm:p-6 p-8 lg:py-8",
      children: [
        e.jsxs("div", {
          className: "md:flex md:justify-between sm:justify-evenly",
          children: [
            e.jsx("div", {
              className: "mb-6 md:mb-0",
              children: e.jsxs("a", {
                href: "/",
                className: "flex items-center",
                children: [
                  e.jsx("img", {
                    src: a,
                    className: "h-8 w-8 mr-1",
                    alt: "iserviceweb Logo",
                  }),
                  e.jsx("span", {
                    className:
                      "self-center text-xl max-sm:text-[1.2rem] font-semibold whitespace-nowrap dark:text-white",
                    children: "iserviceweb",
                  }),
                ],
              }),
            }),
            e.jsxs("div", {
              className:
                "lg:text-base sm:text-sm md:justify-end grid grid-cols-2  gap-8 sm:gap-6 sm:grid-cols-4 montserrat-font max-sm:text-[.879rem]",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Company",
                    }),
                    e.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/about",
                            className: "hover:underline",
                            children: "About Us",
                          }),
                        }),
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/privacy",
                            className: "hover:underline",
                            children: "Privacy Policy",
                          }),
                        }),
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/terms",
                            className: "hover:underline",
                            children: "Terms & Services",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Our Services",
                    }),
                    e.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/services",
                            className: "hover:underline",
                            children: "Services",
                          }),
                        }),
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/requests",
                            className: "hover:underline",
                            children: "Requests",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Help & Support",
                    }),
                    e.jsxs("ul", {
                      className: "text-gray-500 dark:text-gray-400 font-medium",
                      children: [
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx(s, {
                            to: "/faq",
                            className: "hover:underline",
                            children: "FAQ",
                          }),
                        }),
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx("a", {
                            href: "mailto:contact@iservicewebsites.com",
                            title: "Contact via Email",
                            alt: "Contact via Email",
                            className: "hover:underline",
                            children: "Contact Us",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsx("h2", {
                      className:
                        "mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white",
                      children: "Hours",
                    }),
                    e.jsxs("ul", {
                      className: "text-gray-600 dark:text-gray-500 font-medium",
                      children: [
                        e.jsx("li", {
                          className: "mb-4",
                          children: e.jsx("p", {
                            children: "Monday - Friday ",
                          }),
                        }),
                        e.jsx("li", {
                          children: e.jsx("p", { children: " 8AM - 5PM EST" }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.jsx("hr", {
          className:
            "my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8",
        }),
        e.jsxs("div", {
          className:
            " sm:flex max-sm:flex sm:items-center sm:justify-between max-sm:justify-between montserrat-font ",
          children: [
            e.jsxs("span", {
              className:
                "text-sm max-sm:text-[.7rem] text-gray-500 sm:text-center dark:text-gray-400",
              children: [
                "© 2023",
                " ",
                e.jsx(s, {
                  to: "/",
                  className: "hover:underline",
                  children: "iserviceweb",
                }),
                ". All Rights Reserved.",
              ],
            }),
            e.jsxs("a", {
              target: "_blank",
              href: "https://www.linkedin.com/company/iserviceweb",
              className: "text-gray-500 text-sm max-sm:text-md",
              children: [
                "follow us on",
                " ",
                e.jsxs("span", {
                  className:
                    "italic text-indigo-600 dark:text-indigo-500 hover:text-indigo-400  montserrat-font",
                  children: ["LinkedIn.", " "],
                }),
                e.jsx("span", { className: "sr-only", children: "LinkedIn" }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { i as default };
