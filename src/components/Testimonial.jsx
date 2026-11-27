import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";

const sampleTestimonials = [
  {
    quote:
      "'I just love my website updates, Thank you for simplifying my website.'",
    role: "Contractor",
  },
  {
    quote: "'Exceptional developer with loads of talent, Thank you!'",
    role: "Senior Engineer",
  },
  {
    quote:
      "'iServiceWeb improved my website, and now my business looks more professional and runs smoother.'",
    role: "Founder of Startup",
  },
  {
    quote: "'Our website traffic increased after their optimization services.'",
    role: "Marketing Manager",
  },
  {
    quote: "'The maintenance support is top notch and fast.'",
    role: "Small Business Owner",
  },
  {
    quote: "'Their team helped me launch my online store effortlessly.'",
    role: "Entrepreneur",
  },
  {
    quote: "'I saved so much time with their website management.'",
    role: "Freelancer",
  },
  {
    quote: "'Designs are modern, responsive, and very professional.'",
    role: "Creative Director",
  },
  {
    quote: "'I recommend their services to anyone starting a business.'",
    role: "Startup Founder",
  },
];

function getRandomTestimonials(testimonials, count = 3) {
  const shuffled = [...testimonials].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function Testimonials() {
  const [renderTestimonials, setRenderTestimonials] = useState([]);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  useEffect(() => {
    setRenderTestimonials(getRandomTestimonials(sampleTestimonials));
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#FBFCFD] px-6 py-20 sm:py-28 lg:px-8">
      <div className="text-center">
        <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 sm:text-3xl">
          What Our <span className="text-[#8A1DFF]">Clients</span> Say
        </p>
        <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
          Join the list of satisfied clients who have experienced exceptional
          results with us.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3 lg:flex-row justify-evenly">
        {renderTestimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.role}
            quote={testimonial.quote}
            role={testimonial.role}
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

function TestimonialCard({ quote, role, className = "" }) {
  return (
    <article
      className={`mx-auto mt-10 flex flex-col items-center justify-center rounded-lg border border-[#8A1DFF]/20 bg-[#F4EEFF] p-6 text-center shadow-lg max-sm:min-h-[18rem] ${className}`}
    >
      <blockquote className="px-2 text-base font-normal italic leading-8 text-gray-900 montserrat-font sm:px-4 sm:text-xl sm:leading-9">
        {quote}
      </blockquote>
      <div
        className="mt-6 flex gap-1 text-amber-400"
        role="img"
        aria-label="Rated five out of five stars"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon key={index} className="h-5 w-5" aria-hidden="true" />
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-600">
        <span className="font-semibold">{role}</span>
      </p>
    </article>
  );
}

export default Testimonials;
