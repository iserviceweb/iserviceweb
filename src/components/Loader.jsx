import React from "react";
import { Rings } from "react-loader-spinner";


function Loader() {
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


export default Loader;
