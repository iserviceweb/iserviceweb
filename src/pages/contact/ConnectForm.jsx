import { Link } from "react-router-dom";

const SERVICE_OPTIONS = [
  "Web Production & Landing Pages",
  "A/B Testing & Conversion Optimization",
  "SEO & Accessibility Basics",
  "Other Services",
  "Digital Marketing",
  "Free Consultation",
  "Custom Website Build",
  "Website Maintenance Plans",
  "Cancel/Change Maintenance Plan",
  // "Valentine’s Special Offer. Ends: March 31, 2026",
];

const SERVICE_GUIDANCE = {
  "Web Production & Landing Pages":
    "Tell us what you’re looking to build or update, and which pages or features matter most.",
  "A/B Testing & Conversion Optimization":
    "What page or conversion goal would you like to improve? Share any test ideas or results you already have.",
  "SEO & Accessibility Basics":
    "Tell us which pages or search visibility or accessibility concerns you’d like help with.",
  "Digital Marketing":
    "Share your marketing goals, audience, and channels you’d like to explore.",
  "Custom Website Build":
    "Share your goals, desired pages or features, and timeline so we can prepare a tailored quote.",
  "Website Maintenance Plans":
    "Tell us about your website and the ongoing support you’re looking for.",
  "Cancel/Change Maintenance Plan":
    "Briefly describe the maintenance plan change or cancellation you’re requesting.",
  "Free Consultation":
    "Choose a time to book your free consultation. You can return here without losing your details.",
};

function ConnectForm({ formData, errors, handleChange, handleSaveDraft }) {
  const serviceGuidance = SERVICE_GUIDANCE[formData.selectedService];

  return (
    <form onSubmit={handleSaveDraft} className="isolate px-6 lg:px-8">
      <div className="overflow-hidden mx-auto mt-8 max-w-5xl max-sm:px-2">
<div className=" sm:p-6">
              <p className="text-sm text-gray-600 mb-6 montserrat-font text-center">All fields are required</p>
              <div className="grid gap-6">
              <div className="col-span-6 sm:col-span-3 ">
                <div className="col-span-6">
                <label
                  htmlFor="selected-service"
                  className="truncate block text-sm max-sm:text-xs leading-6 text-gray-900 montserrat-font font-semibold"
                >
                  Service Options{" "}
                </label>
                <select
                  value={formData.selectedService}
                  onChange={handleChange}
                  name="selectedService"
                  id="selected-service"
                  autoComplete="off"
                  className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-10 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundSize: '1.25rem 1.25rem',
                    backgroundPosition: 'right 0.75rem center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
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
                {serviceGuidance && (
                  <p
                    className="mt-2 text-sm text-gray-600 montserrat-font"
                    aria-live="polite"
                  >
                    {serviceGuidance}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                  >
                    First name
                  </label>

                  <input
                    name="name"
                    onChange={handleChange}
                    required
                    value={formData.name}
                    type="text"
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
                    Last name
                  </label>
                  <input
                    name="last"
                    value={formData.last}
                    onChange={handleChange}
                    required
                    type="text"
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
                  Email address
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  type="text"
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
                <div>
                  <label
                    htmlFor="phone-number"
                    className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-2 montserrat-font font-semibold"
                  >
                    Phone Number
                  </label>
                  <div className="relative mt-2.5">
                    <div className="absolute inset-y-0 flex items-center">
                      <label htmlFor="country" className="sr-only">
                        Country code
                      </label>
                      <select
                        onChange={handleChange}
                        id="country"
                        name="country"
                        value={formData.country}
                        autoComplete="off"
                        className=" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-8 text-gray-700 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font appearance-none"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                          backgroundSize: '1rem 1rem',
                          backgroundPosition: 'right 0.5rem center',
                          backgroundRepeat: 'no-repeat'
                        }}
                      >
                        <option value="US">US</option>
                        <option value="CA">CA</option>
                        <option value="EU">EU</option>
                      </select>
                    </div>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      type="tel"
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
              </div>

              <label
                htmlFor="service-details"
                className="block max-sm:text-xs text-sm leading-6 text-gray-900 mt-3 montserrat-font font-semibold"
              >
                Details
              </label>
              <div className="mt-2.5 shadow-md sm:col-span-2">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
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
                name="privacyPolicyChecked"
                autoComplete="off"
                checked={formData.privacyPolicyChecked}
                onChange={handleChange}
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
              type="submit"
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
