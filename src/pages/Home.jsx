import React from "react";

import Intro from "../components/Intro";
import FeatureService from "../components/FeatureService";
import Testimonial from "../components/Testimonial";


function Home() {
  return (
    <div className="">
      <Intro />
      <FeatureService />
      <Testimonial />
    </div>
  );
}

export default Home;
