import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SERVICE_OPTIONS = [
  "SEO Services",
  "Other Services",
  "Digital Marketing",
  "Free Consultation",
  "Custom Website Build",
  "Website Maintenance Plans",
  "Cancel/Change Maintenance Plan",
  // "Valentine’s Special Offer. Ends: March 31, 2026",
];

function ConnectForm({
  errors,
  handleSaveDraft,
  name,
  setName,
  last,
  setLastName,
  email,
  setEmail,
  message,
  setMessage,
  company,
  setCompany,
  country,
  setCountry,
  phone,
  setPhone,
  budget,
  setBudget,
  timeline,
  setTimeline,
  examples,
  setExamples,
  preferredContact,
  setPreferedContact,
  selectedService,
  setSelectedService,
  privacyPolicyChecked,
  setPrivacyPolicyChecked,
}) {
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);
  // const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640);
    };

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <form onSubmit={handleSaveDraft} className="isolate px-6 lg:px-8">
      <div className="overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2">
        <div className=" sm:p-6">
          <div className="grid gap-6">
            <div className="col-span-6 sm:col-span-3 ">
              <div className="col-span-6">
                <label
                  htmlFor="selected-service"
                  className="truncate block text-sm max-sm:text-xs leading-6 text-gray-900 montserrat-font font-semibold"
                >
                  Service Options{" "}
                  {/* <span className="required-field text-red-700">*</span> */}
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  id="selected-service"
                  // required
                  autoComplete="off"
                  className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font "
                >
                  {/* <option value="service-options">General Question</option> */}
                  <option value="General Question">General Question</option>

                  {SERVICE_OPTIONS.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.selectedService && (
                  <span className="text-xs  error-color tracking-wider font-normal">
                    {errors.selectedService}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                  >
                    First name{" "}
                    <span className="required-field text-red-700">*</span>
                  </label>

                  <input
                    onChange={(e) => setName(e.target.value)}
                    required
                    value={name}
                    type="text"
                    name="first-name"
                    id="first-name"
                    placeholder="Enter first name"
                    autoComplete="given-name"
                    className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.name && (
                    <span className="text-xs  error-color font-normal tracking-wider">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="col-span-1">
                  <label
                    htmlFor="last-name"
                    className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                  >
                    Last name{" "}
                    <span className="required-field text-red-700">*</span>
                  </label>
                  <input
                    value={last}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    type="text"
                    name="last-name"
                    id="last-name"
                    placeholder="Enter last name"
                    autoComplete="family-name"
                    className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.last && (
                    <span className="text-xs  error-color font-normal tracking-wider">
                      {errors.last}
                    </span>
                  )}
                </div>
              </div>

              {/* Phone number & Email Start */}

              <div>
                <label
                  htmlFor="email-address"
                  className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                >
                  Email address{" "}
                  <span className="required-field text-red-700">*</span>
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="text"
                  name="email-address"
                  id="email-address"
                  placeholder="Enter email"
                  autoComplete="email"
                  className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                />
                {errors.email && (
                  <span className="text-xs  error-color tracking-wider font-normal">
                    {errors.email}
                  </span>
                )}
              </div>

              <div>
                {/* <label
                  htmlFor="phone-number"
                  className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2"
                >
                  Phone Number{" "}
                  <span className="required-field text-red-700">*</span>
                </label> */}
                <div>
                  <label
                    htmlFor="phone-number"
                    className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                  >
                    Phone Number{" "}
                    <span className="required-field text-red-700">*</span>
                  </label>
                  <div className="relative mt-2.5">
                    <div className="absolute inset-y-0 flex items-center">
                      <label htmlFor="country" className="sr-only">
                        Country code
                      </label>
                      <select
                        onChange={(e) => setCountry(e.target.value)}
                        id="country"
                        name="country"
                        value={country}
                        autoComplete="off"
                        className=" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font"
                      >
                        <option value="US">US</option>
                        <option value="CA">CA</option>
                        <option value="EU">EU</option>
                      </select>
                    </div>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      type="tel"
                      name="phone-number"
                      id="phone-number"
                      placeholder="Enter phone"
                      autoComplete="tel"
                      className="truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"
                    />
                    {errors.phone && (
                      <span className="text-xs error-color tracking-wider font-normal">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>
                {/* <div className="relative mt-2.5">
                  <div className="absolute inset-y-0 flex items-center">
                    <select
                      onChange={(e) => setCountry(e.target.value)}
                      id="country"
                      name="country"
                      value={country}
                      autoComplete="off"
                      className=" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font"
                    >
                      <option value="US">US</option>
                      <option value="CA">CA</option>
                      <option value="EU">EU</option>
                    </select>
                  </div>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    name="phone-number"
                    id="phone-number"
                    placeholder="Enter phone"
                    autoComplete="tel"
                    className="truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"
                  />
                  {errors.phone && (
                    <span className="text-xs error-color tracking-wider font-normal">
                      {errors.phone}
                    </span>
                  )}
                </div> */}
              </div>

              {/* Business Name */}

              {/* <label
                htmlFor="company"
                className="block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3 "
              >
                Business Name
              </label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                type="text"
                name="company"
                id="company"
                autoComplete="off"
                placeholder="Enter company"
                className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
              />
              {errors.company && (
                <span className=" text-sm  error-color tracking-wider font-normal">
                  {errors.company}
                </span>
              )} */}

              {/* Project Examples */}
              {/* 
              <div className="col-span-6 sm:col-span-3">
                <label
                  htmlFor="project-examples"
                  className="block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3"
                >
                  Project Examples{" "}
                </label>
                <input
                  value={examples}
                  onChange={(e) => setExamples(e.target.value)}
                  type="text"
                  name="project-examples"
                  id="project-examples"
                  autoComplete="url"
                  placeholder="Project Examples (e.g., www.example.com)"
                  className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                />
                {errors.examples && (
                  <span className="text-xs  error-color tracking-wider font-normal ">
                    {errors.examples}
                  </span>
                )}
              </div> */}

              {/* Budget  */}

              {/* <div className="col-span-6 sm:col-span-3">
                <div>
                  <label
                    htmlFor="budget"
                    className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3"
                  >
                    Budget Range{" "}
                    <span className="required-field text-red-700">*</span>
                  </label>
                  <input
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    type="text"
                    name="budget"
                    id="budget"
                    autoComplete="off"
                    placeholder="Enter budget range (e.g. $500 - $3000)"
                    className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.budget && (
                    <span className="text-xs  error-color tracking-wider font-normal">
                      {errors.budget}
                    </span>
                  )}
                </div>
              </div> */}

              {/* Project Timeline & Prefered contact start*/}

              {/* <div className="col-span-6 sm:col-span-3 grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="project-timeline"
                    className="truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3"
                  >
                    {isSmallScreen ? "Timeline" : "Project Timeline"}{" "}
                   
                  </label>
                  <input
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    type="text"
                    name="project-timeline"
                    id="project-timeline"
                    autoComplete="off"
                    placeholder="Estimated Duration (e.g., 3 to 4 months)"
                    className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.timeline && (
                    <span className="text-xs  error-color tracking-wider font-normal">
                      {errors.timeline}
                    </span>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="preferred-contact"
                    className="truncate max-sm:text-xs block text-sm font-normal leading-6 text-gray-900 mt-3"
                  >
                    {isSmallScreen ? "Contact" : "Preferred Contact"}
                  </label>
                  <input
                    value={preferredContact}
                    onChange={(e) => setPreferedContact(e.target.value)}
                    type="text"
                    name="preferred-contact"
                    id="preferred-contact"
                    autoComplete="off"
                    placeholder="Preferred Contact (e.g., email, phone)"
                    className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.preferredContact && (
                    <span className="text-xs  error-color tracking-wider font-normal">
                      {errors.preferredContact}
                    </span>
                  )}
                </div>
              </div> */}

              {/* Project Timeline & Prefered contact end*/}

              <label
                htmlFor="service-details"
                className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-3 montserrat-font font-semibold"
              >
                Details
                <span className="required-field text-red-700"> *</span>
              </label>
              <div className="mt-2.5 shadow-md sm:col-span-2">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  type="text"
                  name="service-details"
                  id="service-details"
                  autoComplete="off"
                  placeholder="Service Details (provide as much information as possible)"
                  className="block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
                  cols="0"
                  rows="5"
                  maxLength="280"
                />
              </div>
              {errors.message && (
                <span className="text-xs  error-color font-normal tracking-wider">
                  {errors.message}
                </span>
              )}
            </div>
          </div>
          {/* Step 3: Checkbox for privacy policy */}
          <div className="col-span-6 mt-6">
            <label className="flex items-center ">
              <input
                type="checkbox"
                id="privacyPolicyCheckbox"
                name="privacyPolicyCheckbox"
                autoComplete="off"
                onClick={console.log("click")}
                checked={privacyPolicyChecked}
                onChange={() => setPrivacyPolicyChecked(!privacyPolicyChecked)}
                className="truncate form-checkbox h-5 w-5 accent-emerald-400"
              />
              <span className="ml-2  max-sm:text-xs text-sm text-gray-900 montserrat-font font-semibold">
                By selecting this, you agree to our{" "}
                <Link
                  className="text-[#8A1DFF] max-sm:text-xs hover:text-[#6A1FCC]"
                  to="/privacy"
                >
                  privacy policy.
                </Link>
              </span>
            </label>
          </div>
          {errors.privacyPolicyChecked && (
            <span className="text-xs error-color font-normal tracking-wider">
              {errors.privacyPolicyChecked}
            </span>
          )}
          {/* <CardElement /> */}
          <div className="mt-10">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#8A1DFF] hover:bg-[#6A1FCC]"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ConnectForm;