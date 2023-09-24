import React from "react";
import logo from "../assets/isw_icon.png";

// Define a Testimonial component
function Testimonial({ quote, author, role, imageSrc }) {
  return (
    <figure className="mt-10">
      <blockquote className="text-center text-xl max-sm:text-[1rem] font-semibold leading-8 text-gray-900 sm:text-2xl sm:leading-9 font-[montserrat]">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-10">
        <img
          className="mx-auto h-10 w-10 rounded-full"
          src={imageSrc}
          alt={author}
        />
        <div className="mt-3 flex flex-wrap items-center justify-center space-x-2 text-base">
          <div className="font-semibold text-gray-900">{author}</div>
          <svg
            viewBox="0 0 2 2"
            width={3}
            height={3}
            aria-hidden="true"
            className="fill-gray-900"
          >
            <circle cx={1} cy={1} r={1} />
          </svg>
          <div className="text-gray-600">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  const RENDER_TESTIMONIALS = [
    {
      quote:
        "'I just love my website updates, Thank you for simplifying my website.'",
      author: "Artie ",
      role: "CEO of Fixitartie",
      imageSrc:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      quote: "'Exceptional developer with loads of talent, Thank you!'",
      author: "John ",
      role: "Senior Engineer",
      imageSrc: "https://example.com/second-image.jpg",
    },
    // {
    //   quote:
    //     "A third testimonial can be placed here. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    //   author: "Jane Smith",
    //   role: "Founder of Startup Y",
    //   imageSrc: "https://example.com/third-image.jpg",
    // },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white px-6 py-20 sm:py-20 lg:px-8">
      <div className="lg:max-w-auto text-center">
        <p className="mt-2 text-3xl max-sm:text-[1.72rem] text-center font-bold tracking-tight text-gray-900 sm:text-4xl">
          What Our Clients Say
        </p>
        <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]">
          Join the list of satisfied clients who have experienced exceptional
          results with us.
        </p>
        {/* <img className="mx-auto h-16" src={company_logo} alt="" /> */}
      </div>

      <div className="mx-auto sm:w-[sm] md:w-[2xl] lg:max-w-4xl flex flex-wrap justify-center">
        {/* Render each testimonial using the Testimonial component */}
        {RENDER_TESTIMONIALS.map((testimonial, index) => (
          <Testimonial
            key={index}
            quote={testimonial.quote}
            author={testimonial.author}
            role={testimonial.role}
            imageSrc={logo}
            // imageSrc={testimonial.imageSrc}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
