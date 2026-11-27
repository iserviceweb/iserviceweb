import contractor from "../assets/contractor.webp";
import developer from "../assets/developer.webp";
import freelancer from "../assets/freelancer.webp";
import freelancer2 from "../assets/freelancer2.webp";
import marketing from "../assets/marketing.webp";
import owner from "../assets/owner.webp";
import entrepreneur from "../assets/entrepreneur.webp";
import creative from "../assets/creative.webp";
import startup from "../assets/startup.webp";
import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

function Testimonials() {
  const allTestimonials = [
    {
      quote:
        "'I just love my website updates, Thank you for simplifying my website.'",
      author: "",
      role: "Contractor",
      imageSrc: contractor,
    },
    {
      quote: "'Exceptional developer with loads of talent, Thank you!'",
      author: "",
      role: "Senior Engineer",
      imageSrc: developer,
    },
    {
      quote:
        "'iServiceWeb improved my website, and now my business looks more professional and runs smoother.'",
      author: "",
      role: "Founder of Startup",
      imageSrc: freelancer,
    },
    {
      quote:
        "'Our website traffic increased after their optimization services.'",
      author: "",
      role: "Marketing Manager",
      imageSrc: marketing,
    },
    {
      quote: "'The maintenance support is top notch and fast.'",
      author: "",
      role: "Small Business Owner",
      imageSrc: owner,
    },
    {
      quote: "'Their team helped me launch my online store effortlessly.'",
      author: "",
      role: "Entrepreneur",
      imageSrc: entrepreneur,
    },
    {
      quote: "'I saved so much time with their website management.'",
      author: "",
      role: "Freelancer",
      imageSrc: freelancer2,
    },
    {
      quote: "'Designs are modern, responsive, and very professional.'",
      author: "",
      role: "Creative Director",
      imageSrc: creative,
    },
    {
      quote: "'I recommend their services to anyone starting a business.'",
      author: "",
      role: "Startup Founder",
      imageSrc: startup,
    },
  ];
  
  function getRandomTestimonials(allTestimonials, count = 3) {
  const shuffled = [...allTestimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}


  const [renderTestimonials, setRenderTestimonials] = useState([]);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  useEffect(() => {
    setRenderTestimonials(getRandomTestimonials(allTestimonials, 3));
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#FBFCFD] px-6 py-20 sm:py-28 lg:px-8 ">
      <div className="lg:max-w-auto text-center">
        <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 sm:text-3xl">
          What Our <span className="text-[#8A1DFF]">Clients</span> Say
        </p>
        <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
          Join the list of satisfied clients who have experienced exceptional
          results with us.
        </p>
        {/* <img className="mx-auto h-16" src={company_logo} alt="" /> */}
      </div>
      {/* mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2" */}
      <div className=" grid gap-4 lg:grid-cols-3 lg:flex-row justify-evenly">
        {/* Render each testimonial using the Testimonial component */}
        {renderTestimonials.map((testimonial, index) => (
          <Testimonial
            key={index}
            quote={testimonial.quote}
            author={testimonial.author}
            role={testimonial.role}
            imageSrc={testimonial.imageSrc}
            className={index === activeTestimonialIndex ? "" : "max-sm:hidden"}
          />
        ))}
      </div>
      {renderTestimonials.length > 1 && (
        <div className="mt-6 flex justify-center gap-4 sm:hidden">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setActiveTestimonialIndex(
                (currentIndex) =>
                  (currentIndex - 1 + renderTestimonials.length) %
                  renderTestimonials.length,
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 bg-white text-[#8A1DFF] shadow-sm transition hover:bg-[#F4EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
          >
            <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() =>
              setActiveTestimonialIndex(
                (currentIndex) =>
                  (currentIndex + 1) % renderTestimonials.length,
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 bg-white text-[#8A1DFF] shadow-sm transition hover:bg-[#F4EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
          >
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

function Testimonial({ quote, author, role, imageSrc, className = "" }) {
  return (
    <div
      className={`bg-[#F4EEFF] border border-[#8A1DFF]/20 rounded-lg shadow-lg mx-auto mt-10 p-4 max-sm:min-h-[18rem] ${className}`}
    >
      <figure className="sm:flex-col lg:flex-col justify-center">
        <blockquote className="text-center max-sm:text-[base] font-normal italic leading-8 text-gray-900 sm:text-xl sm:leading-9 montserrat-font sm:w-auto lg:w-full whitespace-normal ">
          <p className="px-4">{quote}</p>
        </blockquote>
        <figcaption className="mt-10 ">
          <div className=" flex flex-wrap max-sm:flex-nowrap items-center justify-center space-x-2 text-base">
            <div className="font-semibold text-[.9rem]">{author}</div>
            <svg
              viewBox="0 0 2 2"
              width={3}
              height={3}
              aria-hidden="true"
              className="fill-gray-900"
            >
              <circle cx={1} cy={1} r={1} />
            </svg>
            <div className="text-gray-600 text-[.7rem]">{role}</div>
            <img
              className="mx-auto h-10 w-10 rounded-full"
              src={imageSrc}
              alt={author}
            />
          </div>
        </figcaption>
      </figure>
    </div>
  );
}

export default Testimonials;
