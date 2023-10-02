import React from "react";
import { Rings } from "react-loader-spinner";
import icon from "../assets/isw_icon.png";

function Loader({ type }) {
  if (type === "screen") {
    return (
      <div className="tracking-wider font-normal h-screen flex max-2xl:flex-col z-10 items-center justify-center max-sm:flex-col p-2">
        <img src={icon}
          className="animate-spin h-8  mr-3"
          
        />
        <h1 className="pb-3 m-2 font-normal max-2xl:text-2xl max-sm:text-base">
          one moment please...
        </h1>
      </div>
    );
  } else if (type === "form") {
    return (
      <div className="flex flex-col justify-center items-center font-normal tracking-wider p-2">
        <p>Submitting your form...</p>
      
        <Rings
          height="50"
          width="50"
          radius="9"
          color="#7df50d"
          wrapperStyle={{ padding: ".2em" }}
          wrapperClass=""
          visible={true}
          ariaLabel="rings-loading"
        />
      </div>
    );
  }

  return null;
}

export default Loader;
