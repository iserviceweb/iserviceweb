

//   return (
//     <div className="isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
//       <div
//         className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]"
//         aria-hidden="true"
//       >
//         <div
//           className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#36ce82] to-[#3AB6FF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
//           style={{
//             clipPath:
//               "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
//           }}
//         />
//       </div>
//       <div className="mx-auto max-w-2xl ">
//         <div className=" text-center mx-auto max-w-7xl px-6 lg:px-8 py-20 sm:py-20 lg:py-44">
//           <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900">
//             Get in Touch
//           </h1>
//           <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]">
//             Do you have any questions or need assistance? Feel free to reach out
//             to us. Whether you're looking for website updates, help with domain
//             setup, or expert consultation, we are here to support you in
//             achieving your online goals. Your success is our top priority.
//           </p>
//         </div>
//       </div>
//       <form
//         onSubmit={handleSubmit}
//         className="mx-auto mt-16 max-w-xl sm:mt-20 "
//       >
//         <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 ">
//           <div>
//             <label
//               htmlFor="first-name"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               First name
//             </label>
//             <div className="mt-2.5 shadow-md">
//               <input
//                 onChange={(e) => setName(e.target.value)}
//                 required
//                 value={name}
//                 type="text"
//                 name="first-name"
//                 id="first-name"
//                 placeholder="Enter first name..."
//                 autoComplete="given-name"
//                 className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//               {errors.name && (
//                 <span className="dark:error text-[#ff0000] font-normal tracking-wider montserrat-font">
//                   {errors.name}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div>
//             <label
//               htmlFor="last-name"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               Last name
//             </label>
//             <div className="mt-2.5 shadow-md">
//               <input
//                 value={last}
//                 onChange={(e) => setLastName(e.target.value)}
//                 required
//                 type="text"
//                 name="last-name"
//                 id="last-name"
//                 placeholder="Enter last name..."
//                 autoComplete="family-name"
//                 className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//               {errors.last && (
//                 <span className="dark:error text-[#ff0000] font-normal tracking-wider montserrat-font">
//                   {errors.last}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="sm:col-span-2">
//             <label
//               htmlFor="company"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               Company
//             </label>
//             <div className="mt-2.5 ">
//               <input
//                 value={company}
//                 onChange={(e) => setCompany(e.target.value)}
//                 required
//                 type="text"
//                 name="company"
//                 id="company"
//                 autoComplete="organization"
//                 placeholder="Enter Company name..."
//                 className="shadow-md block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//               {errors.company && (
//                 <span className="dark:error text-[#ff0000] tracking-wider font-normal montserrat-font">
//                   {errors.company}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="sm:col-span-2">
//             <label
//               htmlFor="email-address"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               Email
//             </label>
//             <div className="mt-2.5 shadow-md">
//               <input
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 type="text"
//                 name="email-address"
//                 id="email-address"
//                 placeholder="Enter email..."
//                 autoComplete="email"
//                 className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//               {errors.email && (
//                 <span className="dark:error text-[#ff0000] tracking-wider font-normal montserrat-font">
//                   {errors.email}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="sm:col-span-2">
//             <label
//               htmlFor="phone-number"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               Phone number
//             </label>

//             <div className="relative mt-2.5 shadow-md">
//               <div className="absolute inset-y-0 left-0 flex items-center">
//                 <label htmlFor="country" className="sr-only">
//                   Country
//                 </label>
//                 <select
//                   id="country"
//                   name="country"
//                   className="h-full rounded-md border-0 bg-transparent bg-none py-0 pl-2 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm montserrat-font"
//                 >
//                   <option>US</option>
//                   <option>CA</option>
//                   <option>EU</option>
//                 </select>
//               </div>
//               <input
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 type="text"
//                 name="phone-number"
//                 id="phone-number"
//                 placeholder="Enter phone number..."
//                 autoComplete="tel"
//                 className="block w-full rounded-md border-0 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//               {errors.name && (
//                 <span className="dark:error text-[#ff0000] font-normal tracking-wider montserrat-font">
//                   {errors.name}
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="sm:col-span-2 ">
//             <label
//               htmlFor="service-details"
//               className="block text-sm font-normal leading-6 text-gray-900"
//             >
//               Service Details
//             </label>
//             <div className="mt-2.5 shadow-md">
//               <textarea
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}
//                 required
//                 type="text"
//                 name="service-details"
//                 id="service-details"
//                 placeholder="Service Details (provide as much information as possible)"
//                
//                 className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
//               />
//             </div>
//           </div>
       
//         </div>













import React, { useState, lazy } from "react";
import { db } from "../FirebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import emailjs from "emailjs-com";
import Loader from "./Loader";
import { Link } from "react-router-dom";

const AiFillCheckCircle = lazy(() =>
  import("react-icons/ai").then((module) => ({
    default: module.AiFillCheckCircle,
  }))
);

const SERVICE_OPTIONS = [
  "Website Updates",
  "Domain & Email",
  "Website Creation",
  "Troubleshooting",
  "Consultation",
  "Client Support",
];

function ContactForm() {
  const database = collection(db, "formSubmit");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [name, setName] = useState("");
  const [last, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [examples, setExamples] = useState("");
  const [preferedContact, setPreferedContact] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [privacyPolicyChecked, setPrivacyPolicyChecked] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    last: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true); // set loading to true

 

    const timestamp = serverTimestamp();
    let inputErrors = {
      name: "",
      last: "",
      email: "",
      message: "",
    };

    // Check for input errors
    if (name === "") {
      inputErrors.name = "Please enter your first name.";
    }
    if (last === "") {
      inputErrors.last = "Please enter your last name.";
    }
    if (phone === "") {
      inputErrors.phone = "enter a phone number.";
    }
    if (email === "") {
      inputErrors.email = "Please enter your email.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      inputErrors.email = "Please enter a valid email address.";
    }
    if (budget === "") {
      inputErrors.budget = "Please add a budget range.";
    }
    if (company === "") {
      inputErrors.company = "Please add Company name.";
    }
    if (timeline === "") {
      inputErrors.timeline = "Please add a project timeline.";
    }
    if (preferedContact === "") {
      inputErrors.preferedContact =
        "Please add a preferred form of communication.";
    }
    if (examples === "") {
      inputErrors.examples = "Please add any website examples.";
    }
    if (selectedService === "") {
      inputErrors.selectedService = "Please select a service.";
    }
    if (message === "") {
      inputErrors.message = "Please enter a your service details.";
    }
    if (privacyPolicyChecked === false && !privacyPolicyChecked ) {
      inputErrors.privacyPolicyChecked =
        "Please agree to our privacy policy before submitting.";
       alert("Please agree to our privacy policy before submitting.");
    }
     
    // Displays input errors
    if (
      inputErrors.name ||
      inputErrors.last ||
      inputErrors.email ||
      inputErrors.phone ||
      inputErrors.company ||
      inputErrors.privacyPolicyChecked ||
      inputErrors.budget ||
      inputErrors.timeline ||
      inputErrors.preferedContact ||
      inputErrors.examples ||
      inputErrors.selectedService ||
      inputErrors["service-details"]
    ) {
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
          preferedContact: "",
          examples: "",
          selectedService: "",
          message: "",
        });
      }, 10000); // clear errors after 10 seconds
      return;
    }

    try {
      await addDoc(database, {
        "first-name": name,
        "last-name": last,
        email: email,
        "service-details": message,
        company: company,
        "selected-service": selectedService,
        "phone-number": phone,
        "budget-range": budget,
        "project-timeline": timeline,
        examples: examples,
        "preferred-communication": preferedContact,
        time: timestamp,
      });
      sendConfirmationEmail(
        email,
        name,
        last,
        phone,
        budget,
        company,
        timeline,
        preferedContact,
        examples,
        selectedService,
        message
      );
      clearForm();
      // alert("Your form has been submitted successfully!");
      setTimeout(() => {
        setIsLoading(false); // set loading to false after a delay
        setShowSuccessMessage(true);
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
    email,
    name,
    last,
    phone,
    budget,
    timeline,
    preferredContact,
    examples,
    selectedService,
    message
  ) {
    try {
      await emailjs.send(
        "service_dqb8hgp", // Replace with your EmailJS service ID
        "template_9gwbth9", // Replace with your EmailJS template ID
        {
          to_email: email, // The email address of the user
          subject: `Service Request Confirmation - ${name} ${last}`, // Subject line of the email
          first_name: name, // User's first name
          last_name: last, // User's last name
          email: email, // User's email
          phone: phone, // User's phone number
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
    <div className="isolate bg-white px-6 pt-12 lg:px-8">
      <div
        className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]"
        aria-hidden="true"
      >
        <div
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#36ce82] to-[#3AB6FF] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
      <div className="mx-auto max-w-2xl ">
        <div className=" text-center mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900">
            Get in Touch
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 font-[montserrat]">
            Do you have any questions or need assistance? Feel free to reach out
            to us. Whether you're looking for website updates, help with domain
            setup, or expert consultation, we are here to support you in
            achieving your online goals. Your success is our top priority.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="overflow-hidden mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="px-4 py-5 sm:p-6">
            <div className="grid gap-6">
              <div className="col-span-6 sm:col-span-3 ">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="first-name"
                      className="block text-sm font-normal leading-6 text-gray-900"
                    >
                      First name
                    </label>

                    <input
                      onChange={(e) => setName(e.target.value)}
                      required
                      value={name}
                      type="text"
                      name="first-name"
                      id="first-name"
                      placeholder="Enter first name..."
                      autoComplete="given-name"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.name && (
                      <span className="text-sm dark:error text-[#ff0000] font-normal tracking-wider">
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className="col-span-1">
                    <label
                      htmlFor="last-name"
                      className="block text-sm font-normal leading-6 text-gray-900"
                    >
                      Last name
                    </label>
                    <input
                      value={last}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      type="text"
                      name="last-name"
                      id="last-name"
                      placeholder="Enter last name..."
                      autoComplete="family-name"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.last && (
                      <span className="text-sm dark:error text-[#ff0000] font-normal tracking-wider">
                        {errors.last}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                    >
                      Phone Number
                    </label>
                    <div className="absolute  mt-2.5 ">
                      <div className="absolute inset-y-0 ">
                        <label htmlFor="country" className="sr-only ">
                          Country
                        </label>
                        <select
                          id="country"
                          name="country"
                          className="h-full rounded-md border-0 bg-transparent bg-none  pl-1 pr-1 block text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm montserrat-font"
                        >
                          <option>US</option>
                          <option>CA</option>
                          <option>EU</option>
                        </select>
                      </div>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        type="text"
                        name="phone-number"
                        id="phone-number"
                        placeholder="Enter phone ..."
                        autoComplete="tel"
                        className="block w-full rounded-md border-0 py-2 pl-14 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                      />
                      {errors.phone && (
                        <span className=" text-sm dark:error text-[#ff0000] font-normal tracking-wider">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="col-span-1">
                    <label
                      htmlFor="email-address"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3 "
                    >
                      Email address
                    </label>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      type="text"
                      name="email-address"
                      id="email-address"
                      placeholder="Enter email..."
                      autoComplete="email"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.email && (
                      <span className=" text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-2">
                  <label
                    htmlFor="company"
                    className="block text-sm font-normal leading-6 text-gray-900 mt-3 "
                  >
                    Company Name
                  </label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    type="text"
                    name="company"
                    id="company"
                    placeholder="Enter company..."
                    autoComplete="organization"
                    className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.company && (
                    <span className=" text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                      {errors.company}
                    </span>
                  )}
                </div>

                {/* end here */}

                <div className="col-span-6 sm:col-span-3">
                  <label
                    htmlFor="project-examples"
                    className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                  >
                    Project Examples
                  </label>
                  <input
                    value={examples}
                    onChange={(e) => setExamples(e.target.value)}
                    type="text"
                    name="project-examples"
                    id="project-examples"
                    placeholder="Project Examples (e.g., www.example.com)"
                    className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                  />
                  {errors.examples && (
                    <span className="text-sm dark:error text-[#ff0000] tracking-wider font-normal ">
                      {errors.examples}
                    </span>
                  )}
                </div>

                <div className="col-span-6 sm:col-span-3 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="project-timeline"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                    >
                      Project Timeline
                    </label>
                    <input
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      type="text"
                      name="project-timeline"
                      id="project-timeline"
                      placeholder="Estimated Duration (e.g., 3 to 4 months)"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.timeline && (
                      <span className="text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                        {errors.timeline}
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="preferred-communication"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                    >
                      Preferred Contact
                    </label>
                    <input
                      value={preferedContact}
                      onChange={(e) => setPreferedContact(e.target.value)}
                      type="text"
                      name="preferred-communication"
                      id="preferred-communication"
                      placeholder="Preferred Contact (e.g., email, phone)"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.prefferedContact && (
                      <span className="text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                        {errors.prefferedContact}
                      </span>
                    )}
                  </div>
                </div>

                <div className="col-span-6 sm:col-span-3 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                    >
                      Budget Range
                    </label>
                    <input
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      type="text"
                      name="budget"
                      id="budget"
                      placeholder="Enter budget range... (e.g. $500 - $1500)"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    />
                    {errors.budget && (
                      <span className="text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                        {errors.budget}
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="selected-service"
                      className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                    >
                      Selected Service
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      id="selected-service"
                      className="mt-2 block w-full rounded-md border-0 px-3.5 py-2  shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font
                      bg-transparent bg-none  text-gray-400  montserrat-font"
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.selectedService && (
                      <span className="text-sm dark:error text-[#ff0000] tracking-wider font-normal">
                        {errors.selectedService}
                      </span>
                    )}
                  </div>
                </div>

                <label
                  htmlFor="service-details"
                  className="block text-sm font-normal leading-6 text-gray-900 mt-3"
                >
                  Service Details
                </label>
                <div className="mt-2.5 shadow-md sm:col-span-2">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    type="text"
                    name="service-details"
                    id="service-details"
                    placeholder="Service Details (provide as much information as possible)"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font"
                    cols="0"
                    rows="5"
                    maxLength="280"
                  />
                </div>
                {errors.message && (
                  <span className="text-sm dark:error text-[#ff0000] font-normal tracking-wider">
                    {errors.message}
                  </span>
                )}
              </div>
            </div>
            {/* Step 3: Checkbox for privacy policy */}
            <div className="col-span-6 mt-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={privacyPolicyChecked}
                  onChange={() =>
                    setPrivacyPolicyChecked(!privacyPolicyChecked)
                  }
                  className="form-checkbox h-5 w-5 text-indigo-500"
                />
                <span className="ml-2 text-sm text-gray-900">
                  By selecting this, you agree to our{" "}
                  <Link className="text-indigo-500" to="/privacy">
                    privacy policy.
                  </Link>
                </span>
              </label>
            </div>
            <div className="mt-10">
              <button
                type="submit"
                onClick={handleSubmit}
                className="block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#00b1f9] hover:bg-indigo-500"
              >
                Let's talk
              </button>
            </div>
          </div>
        </div>
      </form>
      {isLoading && <Loader type="form" />}{" "}
      {!isLoading && showSuccessMessage && (
        <div className="z-10 shadow-2xl sh fixed top-0 left-0 w-full h-full bg-[#6867659e] dark:bg-[#4fc1c180] backdrop-blur-sm bg-opacity-50 flex items-center justify-center">
          <div className=" p-8 rounded-md shadow-lg relative bg-gradient-to-r from-[#8fed83] to-[#cbf5cb]">
            <button
              className="absolute top-0 right-0 p-2 text-[black] hover:text-opacity-50 "
              onClick={() => setShowSuccessMessage(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="flex-col text-[#3e653c] tracking-wider">
              <AiFillCheckCircle className="text-[#358d32] h-8 inset-8 w-8" />
              <h2 className="text-lg font-bold mb-4 ">
                Success!
                <p className="font-medium">
                  Your form has been submitted successfully.
                </p>
              </h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
