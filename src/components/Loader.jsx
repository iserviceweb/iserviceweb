import React from "react";
import { Rings } from "react-loader-spinner";


function Loader({ message }) {
  return (
    <div className="flex flex-col justify-center items-center font-normal tracking-wider p-2 text-white">
      {message && <p>{message}</p>}
      
      <Rings
        height="100"
        width="100"
        radius="9"
        color="#7df50d"
        wrapperStyle={{ padding: ".2em" }}
        visible={true}
        ariaLabel="rings-loading"
      />
    </div>
  );
}


export default Loader;
