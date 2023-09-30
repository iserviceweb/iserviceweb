import logo from "../assets/isw_icon.png";

// Define a Testimonial component

function Testimonials() {
  const RENDER_TESTIMONIALS = [
    {
      quote:
        "'I just love my website updates, Thank you for simplifying my website.'",
      author: "",
      role: "CEO of Fixitartie",
      imageSrc:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    },
    {
      quote: "'Exceptional developer with loads of talent, Thank you!'",
      author: "",
      role: "Senior Engineer",
      imageSrc: "https://example.com/second-image.jpg",
    },
    {
      quote:
        "'learn web development from iserviceweb, now im working as a freelancer!'",
      author: "",
      role: "Founder of Startup Y",
      imageSrc: "https://example.com/third-image.jpg",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white px-6 py-20 sm:py-28 lg:px-8 ">
      <div className="lg:max-w-auto text-center">
        <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 sm:text-3xl">
          What Our <span className="text-[#00b2f9a0]">Clients</span> Say
        </p>
        <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]">
          Join the list of satisfied clients who have experienced exceptional
          results with us.
        </p>
        {/* <img className="mx-auto h-16" src={company_logo} alt="" /> */}
      </div>
      {/* mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2" */}
      <div className="p-4 grid lg:grid-cols-3 lg:flex-row justify-evenly">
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


function Testimonial({ quote, author, role, imageSrc }) {
  return (
    <div className="bg-white  rounded-lg shadow-lg mx-4 mt-10 p-4 ">
      <figure className="sm:flex-col lg:flex-col justify-center">
        <blockquote className="text-center max-sm:text-[base] font-normal italic leading-8 text-gray-900 sm:text-xl sm:leading-9 font-[montserrat] sm:w-auto lg:w-full whitespace-normal ">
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
