import React from "react";
import { RotatingLines, ThreeDots } from "react-loader-spinner";

function Loader({ type }) {
  if (type === "screen") {
    return (
      <div className="tracking-wider font-normal h-screen flex max-2xl:flex-col z-10 items-center justify-center  max-sm:flex-col p-2">
        <RotatingLines
          strokeColor="grey"
          strokeWidth="5"
          radius="9"
          animationDuration="1"
          width="50"
          wrapperStyle={{ padding: "8em" }}
          visible={true}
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
        <ThreeDots
          height="50"
          width="50"
          radius="9"
          color="#7df50d"
          ariaLabel="three-dots-loading"
          wrapperStyle={{ padding: ".2em" }}
          wrapperClassName=""
          visible={true}
        />
      </div>
    );
  }

  return null;
}

export default Loader;
