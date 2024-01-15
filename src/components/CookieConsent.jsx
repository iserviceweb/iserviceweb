import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/20/solid";

const CookieConsentBanner = () => {
  const [bannerVisible, setBannerVisible] = useState(true);

  useEffect(() => {
    // Function to get cookies
    const getCookies = () => {
      return document.cookie.split("; ").reduce((acc, cookie) => {
        const [name, value] = cookie.split("=");
        acc[name] = value;
        return acc;
      }, {});
    };

    // Accessing cookies
    const cookies = getCookies();
    console.log("Cookies:", cookies);

    // Check if userDeclinedCookies cookie is present and not expired
    if (cookies.userDeclinedCookies) {
      const expirationTime = new Date(cookies.userDeclinedCookies);
      if (expirationTime > new Date()) {
        // User declined cookies and the expiration time is in the future, hide the banner
        setBannerVisible(false);
      }
    }
  }, []); // The empty dependency array ensures that this effect runs only once when the component mounts.

  const handleAccept = () => {
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 365);
  document.cookie = `userDeclinedCookies=${expirationDate.toUTCString()}; expires=${expirationDate.toUTCString()}; path=/`;
    console.log("Cookies accepted");
    setBannerVisible(false);
  };
  const handleClose = () => {
    // Trigger the same action as accepting cookies
    handleAccept();
  };

  const handleDecline = () => {
    // Set a cookie indicating user's decline for 1 hour
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 1);
    document.cookie = `userDeclinedCookies=true; expires=${expirationDate.toUTCString()}; path=/`;
    setBannerVisible(false);
  };

  return (
    <>
      {bannerVisible && (
        <section className="fixed max-w-md p-4 mx-auto bg-[#FBFCFD] border border-gray-200 dark:bg-gray-800 max-sm:m-3 sm:left-12 bottom-16 dark:border-gray-700 rounded-2xl drop-shadow-2xl ">
          <h2 className="font-semibold text-gray-800 dark:text-white">
            🍪 Cookie Notice
          </h2>

          <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 montserrat-font ">
            We use cookies to ensure that we give you the best experience on our
            website.{" "}
            <Link to="/privacy" className="text-blue-500 hover:underline">
              Read cookies policies
            </Link>
            .
          </p>

          <div className="flex max-sm:justify-center items-center justify-between mt-4 gap-x-4 shrink-0 flex-row-reverse">
            <div className="flex gap-x-4">
              <button
                className="text-xs bg-[#007BFF] font-medium rounded-lg hover:bg-gray-700 text-white px-4 py-2.5 duration-300 transition-colors focus:outline-none"
                onClick={handleAccept}
              >
                Accept
              </button>

              <button
                className="text-xs bg-red-600 font-medium rounded-lg hover:bg-red-500 text-white px-4 py-2.5 duration-300 transition-colors focus:outline-none"
                onClick={handleDecline}
              >
                Decline
              </button>
            </div>
          </div>
          {/* Close button in the top right corner */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 cursor-pointer text-gray-800 dark:text-white "
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </section>
      )}
    </>
  );
};

export default CookieConsentBanner;
