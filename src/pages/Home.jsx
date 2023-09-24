import React from "react";

import Intro from "../components//Intro";
import FeatureService from "../components//FeatureService";
import Testimonial from "../components//Testimonial";
import Contact from "../components//Contact";

function Home() {
  return (
    <div className="">
      <Intro />
      <FeatureService />
      <Testimonial />
      <Contact />
    </div>
  );
}

export default Home;
