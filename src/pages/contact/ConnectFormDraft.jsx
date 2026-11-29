import { Link } from "react-router-dom";

function ConnectFormDraft({ handleSubmit, formData }) {
  return (
    <form onSubmit={handleSubmit} className="isolate">
      <div className="overflow-hidden mx-auto mt-2 max-w-5xl">
        <div className="sm:p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="grid gap-6">
            <div className="col-span-6 ">
              <div className="col-span-6">
                <label
                  htmlFor="selected-service"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                >
                  Service Selected
                </label>
                <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm font-semibold text-gray-900 montserrat-font">
                  {formData.selectedService}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-4">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                  >
                    First name
                  </label>
                  <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-900 montserrat-font">
                    {formData.name || "N/A"}
                  </div>
                </div>
                <div className="col-span-1">
                  <label
                    htmlFor="last-name"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                  >
                    Last name
                  </label>
                  <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-900 montserrat-font">
                    {formData.last || "N/A"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                  <label
                    htmlFor="email-address"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                  >
                    Email address
                  </label>
                  <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-900 montserrat-font truncate">
                    {formData.email || "N/A"}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone-number"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                  >
                    Phone Number
                  </label>
                  <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-900 montserrat-font">
                    {formData.country} {formData.phone || "N/A"}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="service-details"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                >
                  Project Details
                </label>
                <div className="p-3 bg-gray-50 rounded-md border border-gray-200 text-sm text-gray-900 montserrat-font whitespace-pre-wrap min-h-[100px]">
                  {formData.message || "N/A"}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-6 mt-6 flex items-center gap-2 p-3 bg-emerald-50 rounded-lg border border-emerald-100">
            <div
              className={`h-2 w-2 rounded-full ${formData.privacyPolicyChecked ? "bg-emerald-500" : "bg-red-500"}`}
            ></div>
            <span className="text-xs text-gray-600 font-medium montserrat-font">
              {formData.privacyPolicyChecked
                ? "Privacy Policy Agreed"
                : "Privacy Policy NOT Agreed"}
            </span>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="block w-full rounded-full px-8 py-4 text-center text-base font-bold text-white shadow-xl bg-[#8A1DFF] hover:bg-[#6A1FCC] transition-all hover:scale-[1.02] active:scale-95"
            >
              Confirm & Send Message
            </button>
            <p className="mt-4 text-center text-xs text-gray-400 montserrat-font">
              Secure submission via encrypted connection
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default ConnectFormDraft;
