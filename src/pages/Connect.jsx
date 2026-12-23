import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../components/Loader";
import Modals from "../components/Modals";
import ConnectIntro from "../components/ConnectIntro";
import BookConsultation from "../components/BookConsultation";
import FAQConnect from "../components/FAQConnect";
import ConnectForm from "./contact/ConnectForm";
import ConnectFormDraft from "./contact/ConnectFormDraft";
import { HiPencil } from "react-icons/hi2";
import contactLandscape from "../assets/contact-landscape.webp";

const PROJECT_INQUIRY_SERVICES = new Set([
  "Web Production & Landing Pages",
  "A/B Testing & Conversion Optimization",
  "SEO & Accessibility Basics",
  "Custom Website Build",
]);

function Connect() {
  const [searchParams] = useSearchParams();
  const hasCustomWebsiteRequest =
    searchParams.get("service") === "custom-website";
  const hasFreeConsultationRequest =
    searchParams.get("service") === "free-consultation";
  const initialSelectedService = hasCustomWebsiteRequest
    ? "Custom Website Build"
    : hasFreeConsultationRequest
      ? "Free Consultation"
      : "General Question";
  const [formData, setFormData] = useState(() => ({
    name: "",
    last: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    timeline: "",
    examples: "",
    preferredContact: "",
    selectedService: initialSelectedService,
    message: "",
    country: "US",
    privacyPolicyChecked: false,
  }));

  const [isEditing, setIsEditing] = useState(true);
  const [showBookingComponent, setShowBookingComponent] = useState(
    hasFreeConsultationRequest,
  );
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isProjectInquiry, setIsProjectInquiry] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const isCustomWebsiteInquiry =
    hasCustomWebsiteRequest &&
    formData.selectedService === "Custom Website Build";
  const isBookingInquiry =
    showBookingComponent || formData.selectedService === "Free Consultation";

  const navigation = useNavigate();
  const phoneNumberWithCountry = `${formData.country}-${formData.phone}`;
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);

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

  useEffect(() => {
    if (formData.selectedService === "Subscribe Now") {
      navigation("/pricing");
    }
  }, [formData.selectedService, navigation]);

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let formattedValue = value;
    if (name === 'phone' && type !== 'checkbox') {
      formattedValue = formatPhone(value);
    }
    if (name === "selectedService") {
      setShowBookingComponent(value === "Free Consultation");
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : formattedValue,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "required";
    if (!formData.last.trim()) newErrors.last = "required";
    if (!formData.email.trim()) {
      newErrors.email = "required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "invalid email";
    }
    if (!formData.phone.trim()) newErrors.phone = "required";
    if (!formData.selectedService) newErrors.selectedService = "required";
    if (!formData.message.trim()) newErrors.message = "required";
    if (!formData.privacyPolicyChecked) {
      newErrors.privacyPolicyChecked = "Please agree to our privacy policy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveDraft = (e) => {
    if (e) e.preventDefault();
    if (formData.selectedService === "Free Consultation") {
      setShowBookingComponent(true);
      return;
    }
    if (validate()) {
      setIsEditing(false);
    }
  };

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const [{ db }, { addDoc, collection, serverTimestamp }] =
        await Promise.all([
          import("../FirebaseConfig"),
          import("firebase/firestore"),
        ]);
      const database = collection(db, "formSubmit");
      await addDoc(database, {
        "first-name": formData.name,
        "last-name": formData.last,
        email: formData.email,
        "phone-number": phoneNumberWithCountry,
        company: formData.company,
        "budget-range": formData.budget,
        "project-timeline": formData.timeline,
        "preferred-contact": formData.preferredContact,
        examples: formData.examples,
        "selected-service": formData.selectedService,
        "service-details": formData.message,
        time: serverTimestamp(),
      });
      await sendConfirmationEmail();

      setIsProjectInquiry(PROJECT_INQUIRY_SERVICES.has(formData.selectedService));
      setFormData({
        name: "",
        last: "",
        email: "",
        phone: "",
        company: "",
        budget: "",
        timeline: "",
        examples: "",
        preferredContact: "",
        selectedService: initialSelectedService,
        message: "",
        country: "US",
        privacyPolicyChecked: false,
      });

      setTimeout(() => {
        setIsLoading(false);
        setShowSuccessMessage(true);
        setIsEditing(true); // Reset to form view
      }, 2000);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("An error occurred. Please try again later.");
      setIsLoading(false);
    }
  }

  async function sendConfirmationEmail() {
    try {
      const { default: emailjs } = await import("emailjs-com");
      await emailjs.send(
        "service_fjrtjo6",
        "template_9gwbth9",
        {
          to_email: formData.email,
          subject: `Service Request Confirmation - ${formData.name} ${formData.last}`,
          first_name: formData.name,
          last_name: formData.last,
          email: formData.email,
          phone: phoneNumberWithCountry,
          company: formData.company,
          budget: formData.budget,
          timeline: formData.timeline,
          preferredContact: formData.preferredContact,
          examples: formData.examples,
          selectedService: formData.selectedService,
          message: formData.message,
        },
        "fhKiTQ4MUA5DjN9GO",
      );
    } catch (error) {
      console.error("Error sending confirmation email: ", error);
    }
  }

  return (
    <>
      {(isCustomWebsiteInquiry || isBookingInquiry) && (
        <div className=" text-center isolate px-6 pt-20 lg:px-8 relative  ">
          <ConnectIntro
            isCustomWebsiteInquiry={isCustomWebsiteInquiry}
            isBookingInquiry={isBookingInquiry}
          />
        </div>
      )}
      <div className="bg-[#FAFAFA] dark:bg-[#121216] isolate">
        {!showBookingComponent && (
          <div>
            {!isCustomWebsiteInquiry && !isBookingInquiry ? (
              <div className="mx-auto grid max-w-7xl items-start gap-4 px-2 pb-10 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:px-8 lg:pb-16 lg:pt-32">
                <aside className="px-4 pt-5 lg:self-start lg:pt-0">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7C24D8] dark:text-[#c9a6ff] montserrat-font sm:text-sm">
                    We’re here to help
                  </p>
                  <h1 className="mt-3 text-4xl font-normal tracking-tight text-gray-950 dark:text-[#ffffff] sm:text-5xl xl:text-6xl">
                    Let’s Talk
                  </h1>
                  <p className="mt-3 max-w-lg text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font lg:hidden">
                    Tell us what you need, and we’ll get back to you promptly.
                  </p>
                  <p className="mt-5 hidden max-w-lg text-lg leading-8 text-gray-600 dark:text-[#b0b0c0] montserrat-font lg:block">
                    Have a question or project in mind? Tell us a little about
                    what you need, and our team will follow up with the best
                    next step.
                  </p>
                  <div className="mt-6 hidden overflow-hidden rounded-3xl border border-white/80 dark:border-[#2b2b38] shadow-[0_24px_70px_-44px_rgba(47,76,66,0.5)] lg:block">
                    <img
                      src={contactLandscape}
                      alt="Morning light over a mountain lake and forest"
                      className="block h-[700px] w-full object-cover xl:h-[720px]"
                    />
                  </div>
                </aside>
                <ConnectForm
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                  handleSaveDraft={handleSaveDraft}
                />
              </div>
            ) : (
              <ConnectForm
                formData={formData}
                errors={errors}
                handleChange={handleChange}
                handleSaveDraft={handleSaveDraft}
              />
            )}

            {!isEditing && (
              <div
                className="flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50 p-4 cursor-pointer"
                onClick={() => {
                  setIsEditing(true);
                }}
              >
                <div
                  className="relative w-full max-w-3xl max-h-[85vh] mx-auto bg-[#FBFCFD] dark:bg-[#121216] rounded-2xl shadow-2xl p-6 lg:p-10 overflow-y-auto mt-16 border border-gray-200 dark:border-[#2b2b38]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="bg-[#FBFCFD] dark:bg-[#121216]">
                    <div className="flex items-center justify-center mb-6">
                      <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-[#f4f4f6] montserrat-font text-center">
                        {isSmallScreen
                          ? "Review Your Form"
                          : "Review Your Details Before Submitting"}
                      </h2>
                    </div>
                    <button
                      className="absolute top-6 right-6 lg:top-10 lg:right-10 flex items-center justify-center h-10 w-10 rounded-full border border-gray-300/60 dark:border-[#3a3a4a]/60 bg-gray-100/50 text-[#8A1DFF] dark:text-[#b388ff] transition-all duration-300 hover:bg-[#8A1DFF] hover:text-white hover:scale-110 shadow-sm"
                      onClick={() => {
                        setIsEditing(true);
                      }}
                    >
                      <HiPencil className="w-5 h-5" />
                    </button>
                    <ConnectFormDraft
                      handleSubmit={handleSubmit}
                      formData={formData}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="overflow-hidden mx-auto  max-w-5xl px-6 ">
          {showBookingComponent && (
            <BookConsultation onBack={() => setShowBookingComponent(false)} />
          )}
        </div>
        {isLoading && (
          <div className="flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50">
            <Loader message="Submitting your form..." />
          </div>
        )}
        {!isLoading && showSuccessMessage && (
          <Modals
            open={showSuccessMessage}
            setOpen={setShowSuccessMessage}
            isProjectInquiry={isProjectInquiry}
          />
        )}
        <FAQConnect />
        {/* <div className="px-0 pt-0 pb-0  lg:px-0">
        </div> */}
      </div>
    </>
  );
}

export default Connect;
