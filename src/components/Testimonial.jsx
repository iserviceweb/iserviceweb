import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";

const sampleTestimonials = [
  {
    quote:
      "I just love my website updates, Thank you for simplifying my website.",
    role: "Contractor",
  },
  {
    quote: "Exceptional developer with loads of talent, Thank you!",
    role: "Senior Engineer",
  },
  {
    quote:
      "iServiceWeb improved my website, and now my business looks more professional and runs smoother.",
    role: "Founder of Startup",
  },
  {
    quote: "Our website traffic increased after their optimization services.",
    role: "Marketing Manager",
  },
  {
    quote: "The maintenance support is top notch and fast.",
    role: "Small Business Owner",
  },
  {
    quote: "Their team helped me launch my online store effortlessly.",
    role: "Entrepreneur",
  },
  {
    quote: "I saved so much time with their website management.",
    role: "Freelancer",
  },
  {
    quote: "Designs are modern, responsive, and very professional.",
    role: "Creative Director",
  },
  {
    quote: "I recommend their services to anyone starting a business.",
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
    <section className="relative isolate overflow-hidden bg-[#FBFCFD] dark:bg-[#121216] px-6 py-20 sm:py-28 lg:px-8">
      <div className="text-center">
        <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 dark:text-[#f4f4f6] sm:text-3xl">
          What Our <span className="text-[#8A1DFF] dark:text-[#b388ff]">Clients</span> Say
        </p>
        <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
          Join the list of satisfied clients who have experienced exceptional
          results with us.
        </p>
      </div>
      <div className="mx-auto mt-8 grid max-w-6xl gap-6 px-3 sm:px-4 lg:grid-cols-3 lg:gap-8">
        {renderTestimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.role}
            quote={testimonial.quote}
            role={testimonial.role}
            className={`max-sm:col-start-1 max-sm:row-start-1 ${
              index === activeTestimonialIndex ? "" : "max-sm:invisible"
            }`}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-white dark:bg-[#18181f] text-[#8A1DFF] dark:text-[#b388ff] shadow-sm transition hover:bg-[#F4EEFF] dark:hover:bg-[#2a2140] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1DFF]/25 dark:border-[#8A1DFF]/45 bg-white dark:bg-[#18181f] text-[#8A1DFF] dark:text-[#b388ff] shadow-sm transition hover:bg-[#F4EEFF] dark:hover:bg-[#2a2140] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF]"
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
      className={`mx-auto flex h-full w-full flex-col rounded-2xl border border-gray-200 dark:border-[#2b2b38] bg-white dark:bg-[#18181f] p-5 shadow-[0_14px_40px_-28px_rgba(45,27,78,0.35)] sm:p-6 ${className}`}
    >
      <span
        className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4EEFF] dark:bg-[#1d1d26] text-xl font-semibold leading-none text-[#7C24D8] dark:text-[#c9a6ff]"
        aria-hidden="true"
      >
        “
      </span>
      <blockquote className="text-left text-base font-normal leading-7 text-gray-800 dark:text-[#e6e6ec] montserrat-font">
        {quote}
      </blockquote>
      <footer className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 dark:border-[#2b2b38] pt-4">
        <p className="text-xs font-semibold text-gray-600 dark:text-[#b0b0c0] montserrat-font sm:text-sm">
          {role}
        </p>
        <div
          className="flex shrink-0 gap-0.5 text-amber-400"
          role="img"
          aria-label="Rated five out of five stars"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <StarIcon key={index} className="h-4 w-4" aria-hidden="true" />
          ))}
        </div>
      </footer>
    </article>
  );
}

export default Testimonials;
