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
    <form
      onSubmit={handleSaveDraft}
      className="isolate w-full px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mt-6 w-full max-w-3xl">
        <div className="w-full overflow-hidden rounded-2xl border border-gray-200/90 dark:border-[#2b2b38] bg-white dark:bg-[#18181f] shadow-[0_20px_60px_-35px_rgba(45,27,78,0.35)]">
          <div className="border-b border-gray-100 dark:border-[#2b2b38] px-5 py-5 sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7C24D8] dark:text-[#c9a6ff] montserrat-font">
                  Contact request
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-gray-950 dark:text-[#ffffff] sm:text-2xl montserrat-font">
                  Tell us how we can help
                </h2>
              </div>
              <p className="hidden text-xs text-gray-500 dark:text-[#b0b0c0] sm:block montserrat-font">
                All fields required
              </p>
            </div>
          </div>

          <div className="grid w-full min-w-0 gap-7 px-5 py-6 sm:px-8 sm:py-8">
            <fieldset className="w-full min-w-0">
              <legend className="text-sm font-bold text-gray-900 dark:text-[#f4f4f6] montserrat-font">
                1. Choose a service
              </legend>
              <div className="mt-3">
                <label
                  htmlFor="selected-service"
                  className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
                >
                  What can we help with?
                </label>
                <select
                  value={formData.selectedService}
                  onChange={handleChange}
                  name="selectedService"
                  id="selected-service"
                  autoComplete="off"
                  className="mt-2 block w-full min-w-0 appearance-none rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] px-4 py-3 pr-11 text-sm text-gray-950 dark:text-[#ffffff] shadow-sm outline-none transition focus:border-[#8A1DFF] focus:ring-4 focus:ring-[#8A1DFF]/10 montserrat-font"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundSize: "1.25rem 1.25rem",
                    backgroundPosition: "right 0.75rem center",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <option value="General Question">General Question</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.selectedService && (
                  <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                    {errors.selectedService}
                  </span>
                )}
                {serviceGuidance && (
                  <p
                    className="mt-2 text-sm leading-6 text-gray-600 dark:text-[#b0b0c0] montserrat-font"
                    aria-live="polite"
                  >
                    {serviceGuidance}
                  </p>
                )}
              </div>
            </fieldset>

            <fieldset className="w-full min-w-0 border-t border-gray-100 dark:border-[#2b2b38] pt-7">
              <legend className="text-sm font-bold text-gray-900 dark:text-[#f4f4f6] montserrat-font">
                2. Your details
              </legend>
              <div className="mt-3 grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="first-name"
                    className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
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
                    className="mt-2 block w-full rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] px-4 py-3 text-sm text-gray-950 dark:text-[#ffffff] shadow-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] focus:border-[#8A1DFF] focus:ring-4 focus:ring-[#8A1DFF]/10 montserrat-font"
                  />
                  {errors.name && (
                    <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="last-name"
                    className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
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
                    className="mt-2 block w-full rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] px-4 py-3 text-sm text-gray-950 dark:text-[#ffffff] shadow-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] focus:border-[#8A1DFF] focus:ring-4 focus:ring-[#8A1DFF]/10 montserrat-font"
                  />
                  {errors.last && (
                    <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                      {errors.last}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="email-address"
                    className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
                  >
                    Email address
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    type="email"
                    id="email-address"
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="mt-2 block w-full rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] px-4 py-3 text-sm text-gray-950 dark:text-[#ffffff] shadow-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] focus:border-[#8A1DFF] focus:ring-4 focus:ring-[#8A1DFF]/10 montserrat-font"
                  />
                  {errors.email && (
                    <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                      {errors.email}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="phone-number"
                    className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
                  >
                    Phone number
                  </label>
                  <div className="mt-2 flex rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] shadow-sm transition focus-within:border-[#8A1DFF] focus-within:ring-4 focus-within:ring-[#8A1DFF]/10">
                    <label htmlFor="country" className="sr-only">
                      Country code
                    </label>
                    <select
                      onChange={handleChange}
                      id="country"
                      name="country"
                      value={formData.country}
                      autoComplete="off"
                      className="w-20 shrink-0 appearance-none rounded-l-xl border-0 border-r border-gray-200 dark:border-[#2b2b38] bg-transparent py-3 pl-3 pr-8 text-xs text-gray-700 dark:text-[#d4d4de] outline-none montserrat-font"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                        backgroundSize: "0.9rem 0.9rem",
                        backgroundPosition: "right 0.875rem center",
                        backgroundRepeat: "no-repeat",
                      }}
                    >
                      <option value="US">US</option>
                      <option value="CA">CA</option>
                      <option value="EU">EU</option>
                    </select>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      type="tel"
                      id="phone-number"
                      placeholder="(555) 555-5555"
                      autoComplete="tel"
                      className="min-w-0 flex-1 rounded-r-xl border-0 bg-transparent px-3 py-3 text-sm text-gray-950 dark:text-[#ffffff] outline-none placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] montserrat-font"
                    />
                  </div>
                  {errors.phone && (
                    <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="w-full min-w-0 border-t border-gray-100 dark:border-[#2b2b38] pt-7">
              <legend className="text-sm font-bold text-gray-900 dark:text-[#f4f4f6] montserrat-font">
                3. Project details
              </legend>
              <div className="mt-3">
                <label
                  htmlFor="service-details"
                  className="block text-sm font-semibold text-gray-700 dark:text-[#d4d4de] montserrat-font"
                >
                  What would you like us to know?
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  id="service-details"
                  autoComplete="off"
                  placeholder="Share your goals, timeline, and any relevant links..."
                  className="mt-2 block min-h-32 w-full resize-y rounded-xl border border-gray-300 dark:border-[#3a3a4a] bg-white dark:bg-[#18181f] px-4 py-3 text-sm leading-6 text-gray-950 dark:text-[#ffffff] shadow-sm outline-none transition placeholder:text-gray-400 dark:placeholder:text-[#8a8a9c] focus:border-[#8A1DFF] focus:ring-4 focus:ring-[#8A1DFF]/10 montserrat-font"
                  rows="5"
                  maxLength="280"
                />
                {errors.message && (
                  <span className="mt-1 block text-xs font-normal tracking-wide error-color">
                    {errors.message}
                  </span>
                )}
                <p className="mt-2 text-right text-xs text-gray-400 dark:text-[#8a8a9c] montserrat-font">
                  {formData.message.length}/280
                </p>
              </div>
            </fieldset>

            <div className="border-t border-gray-100 dark:border-[#2b2b38] pt-6">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="privacyPolicyCheckbox"
                  name="privacyPolicyChecked"
                  autoComplete="off"
                  checked={formData.privacyPolicyChecked}
                  onChange={handleChange}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-gray-300 dark:border-[#3a3a4a] accent-[#8A1DFF]"
                />
                <span className="text-sm leading-6 text-gray-700 dark:text-[#d4d4de] montserrat-font">
                  I agree to the{" "}
                  <Link
                    className="font-semibold text-[#7C24D8] dark:text-[#c9a6ff] underline-offset-4 hover:underline"
                    to="/privacy"
                  >
                    privacy policy
                  </Link>
                  .
                </span>
              </label>
              {errors.privacyPolicyChecked && (
                <span className="mt-2 block text-xs font-normal tracking-wide error-color">
                  {errors.privacyPolicyChecked}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-xl bg-[#8A1DFF] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(138,29,255,0.75)] transition hover:bg-[#7020C8] focus:outline-none focus:ring-4 focus:ring-[#8A1DFF]/20 sm:w-auto sm:min-w-52 sm:self-end montserrat-font"
            >
              Review request
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ConnectForm;
