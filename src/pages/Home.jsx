import React from 'react'
import NavBar from '../components/NavBar';
import Intro from '../components/Intro';
import FeatureService from '../components/FeatureService';
import Testimonial from '../components/Testimonial';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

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

export default Home