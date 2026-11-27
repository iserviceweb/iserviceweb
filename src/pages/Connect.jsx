import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import Modals from "../components/Modals";
import ConnectIntro from "../components/ConnectIntro";
import BookConsultation from "../components/BookConsultation";
import FAQConnect from "../components/FAQConnect";
import ConnectForm from "./contact/ConnectForm";
import ConnectFormDraft from "./contact/ConnectFormDraft";
import { HiPencil } from "react-icons/hi2";

function Connect() {
  const [isEditing, setIsEditing] = useState(true);

  const [showBookingComponent, setShowBookingComponent] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [name, setName] = useState("");
  const [last, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("US"); // Default to "US"
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [examples, setExamples] = useState("");
  const [preferredContact, setPreferedContact] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [privacyPolicyChecked, setPrivacyPolicyChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    last: "",
    email: "",
    message: "",
  });
  const navigation = useNavigate();
  const phoneNumberWithCountry = `${country}-${phone}`;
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
    // Check if the selected service is "Free Consultation"
    if (selectedService === "Free Consultation") {
      setShowBookingComponent(true);
    } else {
      setShowBookingComponent(false);
    }
    if (selectedService === "Subscribe Now") {
      navigation("/pricing");
    }
  }, [selectedService]);

  const handleSaveDraft = () => {
    if (!collectErrors()) setIsEditing(false);
  };

  function collectErrors() {
    const inputErrors = {};
    // Check for input errors
    if (name === "") {
      inputErrors.name = "required";
    }
    if (last === "") {
      inputErrors.last = "required";
    }
    if (phone === "") {
      inputErrors.phone = "required";
    }
    if (email === "") {
      inputErrors.email = "required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      inputErrors.email = "required";
    }
    // if (budget === "") {
    //   inputErrors.budget = "required";
    // }
    // if (company === "") {
    //   inputErrors.company = "Please add Company name.";
    // }
    // if (timeline === "") {
    //   inputErrors.timeline = "Please add a project timeline.";
    // }
    // if (preferredContact === "") {
    //   inputErrors.preferredContact = "Please add a preferred form of contact.";
    // }
    // if (examples === "") {
    //   inputErrors.examples = "Please add any website examples.";
    // }
    if (selectedService === "") {
      inputErrors.selectedService = "required";
    }
    if (message === "") {
      inputErrors.message = "required";
    }
    if (privacyPolicyChecked === false && !privacyPolicyChecked) {
      inputErrors.privacyPolicyChecked =
        "Please agree to our privacy policy before submitting.";
    }
    console.log(
      inputErrors.name,
      inputErrors.last,
      inputErrors.email,
      inputErrors.phone,
      // inputErrors.company,
      inputErrors.privacyPolicyChecked,
      // inputErrors.budget,
      // inputErrors.timeline,
      // inputErrors.preferredContact,
      // inputErrors.examples,
      inputErrors.selectedService,
      inputErrors.message
    );
    setErrors(inputErrors);
    if (
      inputErrors.name ||
      // inputErrors.last ||
      inputErrors.email ||
      inputErrors.phone ||
      // inputErrors.company ||
      inputErrors.privacyPolicyChecked ||
      // inputErrors.budget ||
      // inputErrors.timeline ||
      // inputErrors.preferredContact ||
      // inputErrors.examples ||
      inputErrors.selectedService ||
      inputErrors.message
    ) {
      console.log("Error??");
      setErrors(inputErrors);
      setIsLoading(false); // set loading to false
      setTimeout(() => {
        setErrors({
          name: "",
          last: "",
          email: "",
          phone: "",
          // budget: "",
          // company: "",
          // timeline: "",
          privacyPolicyChecked: false,
          // preferredContact: "",
          // examples: "",
          selectedService: "",
          message: "",
        });
      }, 10000); // clear errors after 10 seconds
      return true;
    }
    return false;
  }

  async function handleSubmit(e) {
    setIsEditing(true);
    console.log("Form submitted!");
    e.preventDefault();
    setIsLoading(true);
    const inputErrors = {
      name: "",
      last: "",
      email: "",
      message: "",
    };

    // Check for input errors
    if (name === "") {
      inputErrors.name = "enter name.";
    }
    // if (last === "") {
    //   inputErrors.last = "Please enter your last name.";
    // }
    if (phone === "") {
      inputErrors.phone = "phone number.";
    }
    if (email === "") {
      inputErrors.email = "enter email.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      inputErrors.email = "enter a valid email address.";
    }
    // if (budget === "") {
    //   inputErrors.budget = "add a budget range.";
    // }
    // if (company === "") {
    //   inputErrors.company = "Please add Company name.";
    // }
    // if (timeline === "") {
    //   inputErrors.timeline = "Please add a project timeline.";
    // }
    // if (preferredContact === "") {
    //   inputErrors.preferredContact = "Please add a preferred form of contact.";
    // }
    // if (examples === "") {
    //   inputErrors.examples = "Please add any website examples.";
    // }
    if (selectedService === "") {
      inputErrors.selectedService = "select a service.";
    }
    if (message === "") {
      inputErrors.message = "enter details.";
    }
    if (privacyPolicyChecked === false && !privacyPolicyChecked) {
      inputErrors.privacyPolicyChecked =
        "Please agree to our privacy policy before submitting.";
      alert("Please agree to our privacy policy before submitting.");
    }
    // console.log(
    //   inputErrors.name,
    //   inputErrors.last,
    //   inputErrors.email,
    //   inputErrors.phone,
    //   inputErrors.company,
    //   inputErrors.privacyPolicyChecked,
    //   inputErrors.budget,
    //   inputErrors.timeline,
    //   inputErrors.preferredContact,
    //   inputErrors.examples,
    //   inputErrors.selectedService,
    //   inputErrors["service-details"]
    // );
    // Displays input errors
    if (
      inputErrors.name ||
      inputErrors.last ||
      inputErrors.email ||
      inputErrors.phone ||
      // inputErrors.company ||
      inputErrors.privacyPolicyChecked ||
      inputErrors.budget ||
      // inputErrors.timeline ||
      // inputErrors.preferredContact ||
      // inputErrors.examples ||
      inputErrors.selectedService ||
      inputErrors.message
    ) {
      console.log("Error??");
      setErrors(inputErrors);
      setIsLoading(false); // set loading to false
      setTimeout(() => {
        setErrors({
          name: "",
          last: "",
          email: "",
          phone: "",
          budget: "",
          company: "",
          timeline: "",
          privacyPolicyChecked: false,
          preferredContact: "",
          examples: "",
          selectedService: "",
          message: "",
        });
      }, 10000); // clear errors after 10 seconds
      return;
    }

    try {
      const [{ db }, { addDoc, collection, serverTimestamp }] =
        await Promise.all([
          import("../FirebaseConfig"),
          import("firebase/firestore"),
        ]);
      const database = collection(db, "formSubmit");
      await addDoc(database, {
        "first-name": name,
        "last-name": last,
        email: email,
        "phone-number": phoneNumberWithCountry,
        company: company,
        "budget-range": budget,
        "project-timeline": timeline,
        "preferred-contact": preferredContact,
        examples: examples,
        "selected-service": selectedService,
        "service-details": message,
        time: serverTimestamp(),
      });
      await sendConfirmationEmail(
        name,
        last,
        email,
        phoneNumberWithCountry,
        budget,
        company,
        timeline,
        preferredContact,
        examples,
        selectedService,
        message
      );
      clearForm();

      setTimeout(() => {
        setIsLoading(false); // set loading to false after a delay
        setShowSuccessMessage(true);
        setPrivacyPolicyChecked(false);
        setCountry("US");
      }, 2000);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert(
        "An error occurred while submitting the form. Please try again later."
      );
      setIsLoading(false); // set loading to false
    }
  }

  function clearForm() {
    setName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setBudget("");
    setCompany("");
    setTimeline("");
    setPreferedContact("");
    setExamples("");
    setSelectedService("");
    setMessage("");
    setErrors({ name: "", last: "", email: "", message: "" });
  }

  async function sendConfirmationEmail(
    name,
    last,
    email,
    phoneNumberWithCountry,
    budget,
    company,
    timeline,
    preferredContact,
    examples,
    selectedService,
    message
  ) {
    try {
      const { default: emailjs } = await import("emailjs-com");
      await emailjs.send(
        "service_fjrtjo6", // Replace with your EmailJS service ID from Gmail
        "template_9gwbth9", // Replace with your EmailJS template ID
        {
          to_email: email, // The email address of the user
          subject: `Service Request Confirmation - ${name} ${last}`, // Subject line of the email
          first_name: name, // User's first name
          last_name: last, // User's last name
          email: email, // User's email
          phone: phoneNumberWithCountry, // User's phone number
          company: company, // User's Company
          budget: budget, // User's budget range
          timeline: timeline, // User's project timeline
          preferredContact: preferredContact, // User's preferred contact method
          examples: examples, // User's project examples
          selectedService: selectedService, // Selected service from the user
          message: message, // User's service details message
        },
        "fhKiTQ4MUA5DjN9GO" // Replace with your EmailJS user ID
      );
    } catch (error) {
      console.error("Error sending confirmation email: ", error);
    }
  }

  return (
    <>
      <div className=" text-center isolate px-6 pt-12  lg:px-8 relative  sm:pt-32  ">
        <ConnectIntro />
      </div>
      <div className="bg-[#FBFCFD] isolate">
        {!showBookingComponent && (
          <div>
            <ConnectForm
              errors={errors}
              handleSaveDraft={handleSaveDraft}
              name={name}
              setName={setName}
              last={last}
              setLastName={setLastName}
              email={email}
              setEmail={setEmail}
              message={message}
              setMessage={setMessage}
              company={company}
              setCompany={setCompany}
              country={country}
              setCountry={setCountry}
              phone={phone}
              setPhone={setPhone}
              budget={budget}
              setBudget={setBudget}
              timeline={timeline}
              setTimeline={setTimeline}
              examples={examples}
              setExamples={setExamples}
              preferredContact={preferredContact}
              setPreferedContact={setPreferedContact}
              selectedService={selectedService}
              setSelectedService={setSelectedService}
              privacyPolicyChecked={privacyPolicyChecked}
              setPrivacyPolicyChecked={setPrivacyPolicyChecked}
            />

            {!isEditing && (
              <div
                className="flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50 p-4 cursor-pointer"
                onClick={() => {
                  setIsEditing(true);
                }}
              >
                <div
                  className="relative w-full max-w-3xl max-h-[70vh] mx-auto bg-gray-200 rounded-lg shadow-lg p-3 lg:p-10 overflow-y-auto mt-16"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="bg-gray-200">
                    <div className="flex items-center justify-center">
                      {isSmallScreen
                        ? "Review Your Form"
                        : "Please Review Your Form Details Before Submitting"}
                    </div>
                    <div
                      className="absolute top-6 right-3 lg:top-10 lg:right-10"
                      onClick={() => {
                        setIsEditing(true);
                      }}
                    >
                      <HiPencil className="w-6 h-6 text-[#0089f9] hover:text-indigo-500 hover:scale-110" />
                    </div>
                    <ConnectFormDraft
                      handleSubmit={handleSubmit}
                      initialDetails={{
                        selectedService: selectedService,
                        name: name,
                        last: last,
                        email: email,
                        country: country,
                        phone: phone,
                        company: company,
                        examples: examples,
                        budget: budget,
                        timeline: timeline,
                        preferredContact: preferredContact,
                        message: message,
                        privacyPolicyChecked: privacyPolicyChecked,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="overflow-hidden mx-auto  max-w-5xl px-6 ">
          {showBookingComponent && <BookConsultation />}
        </div>
        {isLoading && (
          <div className="flex items-center justify-center fixed inset-0 z-50 bg-black bg-opacity-50">
            <Loader message="Submitting your form..." />
          </div>
        )}
        {!isLoading && showSuccessMessage && (
          <>
            <Modals />
          </>
        )}
        <FAQConnect />
        {/* <div className="px-0 pt-0 pb-0  lg:px-0">
        </div> */}
      </div>
    </>
  );
}

export default Connect;
