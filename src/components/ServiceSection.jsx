import ph_ui from "../assets/ph_ui.png";
import ux_signIn from "../assets/ux_signIn.png";
import graphic_design from "../assets/graphic_design.png";
import ph_video_img from "../assets/ph_vid_img.png";
import { StarIcon } from "@heroicons/react/20/solid";
import { Link } from "react-router-dom";

const product = {
  name: "Website Creation",
  price: "Request Quote",
  breadcrumbs: [
    { id: 1, name: "Business" },
    { id: 2, name: "Services" },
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
    "At PressLike, a branding-centric marketing firm, innovative app development was championed. Google Cloud Functions were leveraged for backend optimization, complemented by the integration of React Native for a user-friendly front-end, ultimately streamlining operations. This approach facilitated simplified user interactions through the configuration of third-party services, thereby enhancing customer service and daily operational efficiency.",
  services: [
    "User-Friendly Interface",
    "Efficient Backend Optimization",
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
    "Web Development Tutoring",
  ],
  details:
    "Are you interested in our app's development, which includes efficient backend optimization, user-friendly front-end integration, and streamlined operational enhancements? The price for our services can vary based on your specific needs, the complexity of your project, and the timeline. Please note: that the price mentioned here is for reference purposes only and serves as a sample. For a more accurate estimate tailored to your project, feel free to reach out to our sales team. We're here to assist you and look forward to your response.",
};
const reviews = { href: "#", average: 4, totalCount: 117 };

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function ServiceSection() {
  return (
    <div className="bg-white">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8"
          >
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <div className="flex items-center montserrat-font">
                  <a
                    href={breadcrumb.href}
                    className="mr-2 text-sm font-medium text-gray-900"
                  >
                    {breadcrumb.name}
                  </a>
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
              <a
                href={product.href}
                aria-current="page"
                className="font-medium text-gray-500 hover:text-gray-600 "
              >
                {product.name}
              </a>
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

          {/* Options */}
          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h2 className="sr-only">Product information</h2>
            <p className="text-3xl tracking-tight text-gray-900">
              {product.price}
            </p>

            {/* Reviews */}
            <div className="mt-6">
              <h3 className="sr-only">Reviews</h3>
              <div className="flex items-center">
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      className={classNames(
                        reviews.average > rating
                          ? "text-gray-900"
                          : "text-gray-200",
                        "h-5 w-5 flex-shrink-0"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="sr-only">{reviews.average} out of 5 stars</p>
                <p className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500 montserrat-font">
                  {reviews.totalCount} reviews
                </p>
              </div>
              <div className="mt-10">
                <h2 className="text-sm font-medium text-gray-900">Details</h2>
              </div>
              <div className="mt-4 space-y-6 montserrat-font">
                <p className="text-sm text-gray-600">{product.details}</p>
                <p>Estimated Price: $XXXX (Sample Price)</p>
              </div>
            </div>

            <form className="mt-10">
              <Link
                to="/contact"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Request a Quote
              </Link>
            </form>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6 ">
            {/* Description and details */}
            <div>
              <h3 className="sr-only">Description</h3>

              <div className="space-y-6">
                <p className="text-base text-gray-900 montserrat-font">
                  {product.description}
                </p>
                <a
                  href="https://app.amazingagent.com/"
                  target="_blank"
                  alt="presslike-clients-page"
                  className="text-sm font-semibold leading-6 text-gray-900 underline decoration-sky-500"
                >
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-medium text-gray-900">Services</h3>

              <div className="mt-4 montserrat-font">
                <ul role="list" className="list-disc space-y-2 pl-4 text-sm">
                  {product.services.map((service) => (
                    <li key={service} className="text-gray-400">
                      <span className="text-gray-600">{service}</span>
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
