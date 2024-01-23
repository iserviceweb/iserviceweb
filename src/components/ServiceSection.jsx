import ph_ui from "../assets/brand_ui.png";
import ux_signIn from "../assets/ux_signIn.png";
import graphic_design from "../assets/graphic_design.png";
import ph_video_img from "../assets/brand_hero.png";
import { Link } from "react-router-dom";
import { QuestionMarkCircleIcon } from "@heroicons/react/20/solid";
import { useState } from "react";

const info = [
  "Enhance user engagement with intuitive and accessible interfaces, ensuring a seamless experience for your audience.",
  "Streamline content management systems for optimal performance, making updates and edits efficient and hassle-free.",
  "Optimize your business processes, improving efficiency and effectiveness through strategic streamlining.",
  "Develop a distinctive online presence with a branding-focused strategy, aligning your website with your brand identity.",
  "Keep your website current with regular updates, ensuring the latest content and features for your audience.",
  "Revitalize and modernize existing websites, maintaining design integrity while adding contemporary functionality.",
  "Safeguard the aesthetic appeal and visual consistency of your website design for a polished and professional look.",
  "Guarantee that your website is responsive and functions seamlessly across various devices, maximizing user experience.",
  "Seamlessly transfer domain names, connecting them to your websites for a smooth transition.",
  "Establish a strong online presence by connecting new domain names to your websites effectively.",
  "Create a professional email infrastructure, enhancing communication and credibility for your business.",
  "Receive expert guidance on configuring your website and email settings for optimal performance.",
  "Craft bespoke websites from scratch, tailored to your unique requirements and business objectives.",
  "Bring your vision to life with custom-designed websites, reflecting your brand identity and goals.",
  "Prioritize user experience with designs that adapt seamlessly to different devices, ensuring accessibility for all.",
  "Enhance user engagement with interactive elements, adding dynamism and functionality to your website.",
  "Diagnose and resolve website issues promptly, ensuring uninterrupted online functionality.",
  "Identify and address website issues efficiently, ensuring optimal performance and user satisfaction.",
  "Boost website performance and fortify security measures to provide a safe and efficient online environment.",
  "Work closely with our in-house engineers to implement cutting-edge solutions for your website's success.",
  "Receive expert advice on effective website strategies, tailored to meet your specific business objectives.",
  "Tap into our expertise for strategic advice on optimizing your website to achieve your business goals.",
  "Customize website solutions to align with your unique business objectives, ensuring a personalized approach.",
  "Work collaboratively to assess your unique requirements, tailoring solutions for a perfect fit.",
  "Maintain open communication channels, providing responsive support to address client queries and concerns.",
  "Foster transparent communication channels, ensuring a strong and supportive client relationship.",
  "Respond promptly to client inquiries and concerns, offering reliable support for a positive client experience.",
  "Build lasting relationships centered around client needs, ensuring satisfaction and trust.",
  "Receive personalized tutoring sessions for web development, accelerating your learning and skills growth.",
];

const product = {
  name: "Website Creation",
  title: "Custom Website Creation",
  breadcrumbs: [
    { name: "Starter Plan" },
  ],
  images: [
    {
      src: ph_ui,
      alt: "Full Home Screen",
    },
    {
      src: graphic_design,
      alt: "Graphic design",
    },
    {
      src: ph_video_img,
      alt: "Modern hero video on webpage",
    },
    {
      src: ux_signIn,
      alt: "Modern Sign In page",
    },
  ],

  description:
    "At a branding-focused marketing startup, we prioritized innovative app development to enhance operations. Our approach involved user-friendly interfaces and streamlined processes, improving customer service and daily efficiency. Explore the impact of our strategies!",
  services: [
    "User-Friendly Interface",
    "Efficient CMS Optimization",
    "Enhanced Operations Streamlining",
    "Branding-Centric Approach",
    "Website Updates",
    "Update existing websites",
    "Ensure design integrity",
    "Ensure responsiveness and functionality",
    "Domain Transfers",
    "Connect new domain names to websites",
    "Set up professional email addresses",
    "Provide guidance on configurations",
    "Website Creation",
    "Develop custom websites from scratch",
    "Responsive and user-friendly designs",
    "Implement interactive features",
    "Troubleshooting",
    "Diagnose and resolve website issues",
    "Enhance performance and security",
    "Collaborate with in-house engineers",
    "Consultation",
    "Expert advice on website strategies",
    "Tailor solutions to client objectives",
    "Collaborate to assess unique needs",
    "Client Support",
    "Maintain open communication channels",
    "Address client queries and concerns",
    "Foster client-centric relationships",
    "1-0n-1 Web Development Tutoring",
  ],
  details:
    "Interested in our web development services? We specialize in creating user-friendly front-end experiences, ensuring efficiency and streamlined operations. Explore our pricing page to choose the right plan for your project. Please note that the mentioned price is for reference only. For a personalized estimate, reach out to our sales team. We're here to assist you and look forward to your response.",
};




function ServiceSection() {

  const [hoverService, setHoverService] = useState(null);
  return (
    <div className="bg-[#FBFCFD]">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8"
          >
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.name}>
                <div className="flex items-center montserrat-font">
                  <p className="mr-2 text-sm font-medium text-gray-900">
                    {breadcrumb.name}
                  </p>
                  <svg
                    width={16}
                    height={20}
                    viewBox="0 0 16 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-5 w-4 text-gray-300"
                  >
                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                  </svg>
                </div>
              </li>
            ))}
            <li className="text-sm ">
              <p className="font-medium text-gray-500">{product.title}</p>
            </li>
          </ol>
        </nav>

        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-x-8 lg:px-8">
          <div className="aspect-h-4 aspect-w-3 hidden overflow-hidden rounded-lg lg:block">
            <img
              src={product.images[0].src}
              alt={product.images[0].alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="hidden lg:grid lg:grid-cols-1 lg:gap-y-8">
            <div className="aspect-h-2 aspect-w-3 overflow-hidden rounded-lg">
              <img
                src={product.images[1].src}
                alt={product.images[1].alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="aspect-h-2 aspect-w-3 overflow-hidden rounded-lg">
              <img
                src={product.images[2].src}
                alt={product.images[2].alt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="aspect-h-5 aspect-w-4 lg:aspect-h-4 lg:aspect-w-3 sm:overflow-hidden sm:rounded-lg">
            <img
              src={product.images[3].src}
              alt={product.images[3].alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        {/* Product info */}
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto,auto,1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-normal tracking-tight text-gray-900 sm:text-3xl">
              {product.name}
            </h1>
          </div>

          {/* project title */}
          <div className="mt-4 lg:row-span-3 lg:mt-0">
            {/* Reviews */}
            <div className="mt-6">
              <div className="mt-4 space-y-6 montserrat-font">
                <p className="text-sm text-gray-600">{product.details}</p>
                <p>
                  Estimated Price: $500 - $3000 <br />
                  (Actual costs may vary)
                </p>
              </div>
            </div>

            <form className="mt-10">
              <Link
                to="/pricing"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-[#b41dff] px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                view our prices
              </Link>
            </form>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6 ">
            {/* Description  */}

            <div className="space-y-6">
              <p className="text-base text-gray-900 montserrat-font">
                {product.description}
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-base font-medium text-gray-900">
                {" "}
                Services We Specialize In
              </h3>

              <div className="mt-4 montserrat-font">
                <ul  className="space-y-2 px-8 max-sm:px-2 text-sm">
                  {product.services.map((service, index) => (
                    <li
                      key={service}
                      className="text-gray-400 flex justify-between align-baseline relative"
                    >
                      <span className="text-gray-600">{service}.</span>
                      <QuestionMarkCircleIcon
                        className="ml-2 h-4 w-4 max-sm:h-3 text-blue-500 cursor-pointer hover:text-[#777579]"
                        onClick={()=> setHoverService(index)}
                        // onMouseEnter={() => setHoverService(index)}
                        onMouseLeave={() => setHoverService(null)}
                      />
                      {hoverService === index && (
                        <div className="absolute opacity-96 bg-red-400 p-2 text-sm rounded shadow-md max-w-xs text-black z-10">
                          <p className="font-semibold">{service}:</p> {info[index]}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceSection;
