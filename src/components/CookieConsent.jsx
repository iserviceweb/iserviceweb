import React, { useState, useEffect} from "react";
import CookieConsent from "react-cookie-consent";
import { Link } from "react-router-dom"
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

    // You can now use the 'cookies' object to get values or perform actions based on the presence of specific cookies.
  }, []); // The empty dependency array ensures that this effect runs only once when the component mounts.

  const handleAccept = () => {
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 365);
    document.cookie = `userAcceptedCookies=true; expires=${expirationDate.toUTCString()}; path=/`;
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
    console.log("Cookies declined");
  };

  return (
    <>
      {bannerVisible && (
        <CookieConsent
          location="bottom"
          buttonText="Accept"
          declineButtonText="Decline"
          cookieNameAccept="userAcceptedCookies"
          cookieNameDecline="userDeclinedCookies"
          style={{
            background: "#333",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
          }}
          buttonStyle={{
            color: "#fff",
            background: "#007BFF",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
          }}
          declineButtonStyle={{
            color: "#fff",
            fontSize: "0.875rem",
            background: "#dc3545",
            marginLeft: "15px",
            borderRadius: "0.375rem",
            fontWeight: "normal",
          }}
          onAccept={handleAccept}
          onDecline={handleDecline}
          enableDeclineButton={true}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white cursor-pointer"
          >
            X
          </button>
          <h2 className="mb-4">We Respect your Privacy</h2>
          <span className="montserrat-font flex flex-wrap">
            We and our third-party partners use cookies and other tracking
            technologies.
            <br />
            <Link className="mt-2" to="/privacy" style={{ color: "#007BFF" }}>
              learn more
            </Link>
          </span>
        </CookieConsent>
      )}
    </>
  );
};

export default CookieConsentBanner;
