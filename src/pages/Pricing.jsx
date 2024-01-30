// import React, { useState, useEffect } from "react";
// import { loadStripe } from "react-stripe-js";
// import { Elements, PaymentElement } from "@stripe/react-stripe-js";
// import BookConsultation from "../components/BookConsultation";
// import PricingCards from "../components/PricingCards";

// const stripePromise = loadStripe(
//  STRIPE_SECRECT_KEY
// );

// const Pricing = () => {
//   const [monthlyPrice, setMonthlyPrice] = useState(true);
//   const [clientSecretState, setClientSecret] = useState(null);

//   const handleNext = (field, value) => {
//     console.log(`Field: ${field}, Value: ${value}`);
//     // Add logic to handle the data as needed
//   };

//   useEffect(() => {
//     const handleClientSecret = async () =>
//     {
//         const response = await fetch(
//           "http://localhost:3001/api/payment/create-payment-intent",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ amount: 1000 }), // Replace with your desired amount
//           }
//         );
//         // console.log(clientSecret);

//         const { clientSecret } = await response.json();
//         setClientSecret(clientSecret);
//     }
//     handleClientSecret();
//   }, []);

//   const handleSubmit = async (event) => {
//     // We don't want to let default form submission happen here,
//     // which would refresh the page.
//     event.preventDefault();

//     if (!stripe || !elements) {
//       // Stripe.js hasn't yet loaded.
//       // Make sure to disable form submission until Stripe.js has loaded.
//       return;
//     }

//     const result = await stripe.confirmPayment({
//       //`Elements` instance that was used to create the Payment Element
//       elements,
//       confirmParams: {
//         return_url: "https://example.com/order/123/complete",
//       },
//     });

//     if (result.error) {
//       // Show error to your customer (for example, payment details incomplete)
//       console.log(result.error.message);
//     } else {
//       // Your customer will be redirected to your `return_url`. For some payment
//       // methods like iDEAL, your customer will be redirected to an intermediate
//       // site first to authorize the payment, then redirected to the `return_url`.
//     }
//   };
//   const options = {
//     clientSecret: clientSecretState,
//   };

//   const Arrow = ({ strokColor }) => {
//     return (
//       <svg
//         width="107"
//         height="88"
//         viewBox="0 0 107 88"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         className="w-12 md:w-20 h-20 -mt-0"
//       >
//         <path
//           d="M95.4463 61.5975C83.1573 64.6611 68.4838 65.2433 57.6839 57.506C50.782 52.5613 47.1171 42.5628 49.6964 34.4471C52.1324 26.7825 57.8212 20.0482 66.3457 20.2534C70.789 20.3604 74.6201 22.4047 75.429 27.084C76.6648 34.2329 69.5331 41.6308 63.8629 44.7405C46.1672 54.4452 21.1341 53.9052 4.27686 42.6407"
//           stroke={strokColor}
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//         <path
//           d="M11.7068 55.8447C9.64482 52.9634 5.14208 46.2418 3.62681 42.4054"
//           stroke={strokColor}
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//         <path
//           d="M3.62695 42.4055C7.1396 41.942 15.124 40.6363 18.9603 39.121"
//           stroke={strokColor}
//           strokeWidth="3"
//           strokeLinecap="round"
//         />
//       </svg>
//     );
//   };

//   if (!clientSecretState)
//     return null;
//   // console.log(clientSecretState);
//   return (
//     <div>
//       <div className="relative isolate px-6 pt-12 lg:px-8">
//         <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:pt-44">
//           <div className="text-center ">
//             <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
//               Choose a plan that's right for you!
//             </h1>
//             <div className="mx-auto max-w-2xl pt-10 sm:pt-10 lg:pt-20 text-base gap-4 flex items-center justify-center ">
//               <span>Pay monthly </span>
//               <div className="items-center flex">
//                 <label
//                   htmlFor="small-toggle"
//                   className="inline-flex relative cursor-pointer"
//                 >
//                   <input
//                     type="checkbox"
//                     value=""
//                     onClick={() => setMonthlyPrice(!monthlyPrice)}
//                     id="small-toggle"
//                     className="sr-only peer"
//                   />
//                   <div className="w-9 h-5 flex-1 align-middle bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-0.5 after:bg-[#FBFCFD] after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-[#00b2f9f0] "></div>
//                 </label>
//               </div>
//               <span>Pay yearly</span>
//               <div className=" flex items-center pt-2 md:pt-10">
//                 <Arrow strokColor={`#6366f1`} />
//                 <span className="mt-5 text-sm md:text-lg text-indigo-500 font-medium pr-2 pt-2">
//                   Save 25%
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//         <BookConsultation onNext={handleNext} />
//         <PricingCards monthlyPrice={monthlyPrice} />
//     </div>
//   );
// };

// export default Pricing;

// ! START OF FORM TRANSFER BELOW HERE !


// import React, { useState, useEffect } from "react";

// // stripe
// import { useElements, useStripe } from "@stripe/react-stripe-js";

// import { db } from "../FirebaseConfig";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import emailjs from "emailjs-com";
// import Loader from "../components/Loader";
// import { Link } from "react-router-dom";
// import Modals from "../components/Modals";
// import ConnectIntro from "../components/ConnectIntro";
// import BookConsultation from "../components/BookConsultation";

// const PRICING_OPTIONS = [
//   "Starter($20/Mo or $240/yr)",
//   "Standard ($40/Mo or $480/yr)",
//   "Premium ($60/Mo or $720/yr)",
// ];

// const PRICING_VALUES = {
//     "Starter($20/Mo or $240/yr)": ["price_1OddMeJIuFCCTBU951KB0vmc", "price_1OddMeJIuFCCTBU951KB0vmc"] 
// };

// function Pricing() {
//   const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);
//   const database = collection(db, "formSubmit");
//   const [showSuccessMessage, setShowSuccessMessage] = useState(false);
//   const [name, setName] = useState("");
//   const [last, setLastName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [company, setCompany] = useState("");
//   const [country, setCountry] = useState("US"); // Default to "US"
//   const [phone, setPhone] = useState("");
//   const [budget, setBudget] = useState("");
//   const [timeline, setTimeline] = useState("");
//   const [examples, setExamples] = useState("");
//   const [preferredContact, setPreferedContact] = useState("");
//   const [selectedService, setSelectedService] = useState("");
//   const [privacyPolicyChecked, setPrivacyPolicyChecked] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({
//     name: "",
//     last: "",
//     email: "",
//     message: "",
//   });
//   const stripe = useStripe();
//   const elements = useElements();

//   const phoneNumberWithCountry = `${country}-${phone}`;


//     useEffect(() => {
//       const handleResize = () => {
//         setIsSmallScreen(window.innerWidth < 640);
//       };

//       // Add event listener for window resize
//       window.addEventListener("resize", handleResize);

//       // Clean up the event listener when the component unmounts
//       return () => {
//         window.removeEventListener("resize", handleResize);
//       };
//     }, []);

//   async function handleSubmit(e) {
//     console.log("Form submitted!");
//     e.preventDefault();
//     setIsLoading(true);
//     await createSubscription();
//     const timestamp = serverTimestamp();
//     let inputErrors = {
//       name: "",
//       last: "",
//       email: "",
//       message: "",
//     };

//     // Check for input errors
//     if (name === "") {
//       inputErrors.name = "Please enter your first name.";
//     }
//     // if (last === "") {
//     //   inputErrors.last = "Please enter your last name.";
//     // }
//     // if (phone === "") {
//     //   inputErrors.phone = "enter a phone number.";
//     // }
//     if (email === "") {
//       inputErrors.email = "Please enter your email.";
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       inputErrors.email = "Please enter a valid email address.";
//     }
//     if (budget === "") {
//       inputErrors.budget = "Please add a budget range.";
//     }
//     // if (company === "") {
//     //   inputErrors.company = "Please add Company name.";
//     // }
//     if (timeline === "") {
//       inputErrors.timeline = "Please add a project timeline.";
//     }
//     // if (preferredContact === "") {
//     //   inputErrors.preferredContact = "Please add a preferred form of contact.";
//     // }
//     // if (examples === "") {
//     //   inputErrors.examples = "Please add any website examples.";
//     // }
//     if (selectedService === "") {
//       inputErrors.selectedService = "Please select a service.";
//     }
//     // if (message === "") {
//     //   inputErrors.message = "Please enter a your service details.";
//     // }
//     if (!privacyPolicyChecked) {
//       inputErrors.privacyPolicyChecked =
//         "Please agree to our privacy policy before submitting.";
//       alert("Please agree to our privacy policy before submitting.");
//     }
//     console.log( inputErrors.name ,
//       inputErrors.last ,
//       inputErrors.email ,
//       inputErrors.phone ,
//       inputErrors.company ,
//       inputErrors.privacyPolicyChecked ,
//       inputErrors.budget ,
//       inputErrors.timeline ,
//       inputErrors.preferredContact ,
//       inputErrors.examples ,
//       inputErrors.selectedService ,
//       inputErrors["service-details"]);
//     // Displays input errors
//     if (
//       inputErrors.name ||
//       inputErrors.last ||
//       inputErrors.email ||
//       inputErrors.phone ||
//       inputErrors.company ||
//       inputErrors.privacyPolicyChecked ||
//       // inputErrors.budget ||
//       inputErrors.timeline ||
//       inputErrors.preferredContact ||
//       inputErrors.examples ||
//       inputErrors.selectedService ||
//       inputErrors["service-details"]
//     ) {
//       setErrors(inputErrors);
//       setIsLoading(false); // set loading to false
//       setTimeout(() => {
//         setErrors({
//           name: "",
//           last: "",
//           email: "",
//           phone: "",
//           budget: "",
//           company: "",
//           timeline: "",
//           privacyPolicyChecked: false,
//           preferredContact: "",
//           examples: "",
//           selectedService: "",
//           message: "",
//         });
//       }, 10000); // clear errors after 10 seconds
//       return;
//     }

//     try {
//       await addDoc(database, {
//         "first-name": name,
//         "last-name": last,
//         email: email,
//         "phone-number": phoneNumberWithCountry,
//         company: company,
//         "budget-range": budget,
//         "project-timeline": timeline,
//         "preferred-contact": preferredContact,
//         examples: examples,
//         "selected-service": selectedService,
//         "service-details": message,
//         time: timestamp,
//       });
//       await sendConfirmationEmail(
//         name,
//         last,
//         email,
//         phoneNumberWithCountry,
//         budget,
//         company,
//         timeline,
//         preferredContact,
//         examples,
//         selectedService,
//         message
//       );
//       clearForm();
    
//       setTimeout(() => {
//         setIsLoading(false); // set loading to false after a delay
//         setShowSuccessMessage(true);
//         setPrivacyPolicyChecked(false);
//         setCountry("US");
//       }, 2000);
//     } catch (error) {
//       console.error("Error adding document: ", error);
//       alert("An error occurred while submitting the form. Please try again later.");
//       setIsLoading(false); // set loading to false
//     }
//   }

//   function clearForm() {
//     setName("");
//     setLastName("");
//     setPhone("");
//     setEmail("");
//     setBudget("");
//     setCompany("");
//     setTimeline("");
//     setPreferedContact("");
//     setExamples("");
//     setSelectedService("");
//     setMessage("");
//     setErrors({ name: "", last: "", email: "", message: "" });
//   }

//   const createSubscription = async () => {
//     try {
//       // create a payment method
//       const paymentMethod = await stripe?.createPaymentMethod({
//         type: "card",
//         card: elements?.getElement(CardElement),
//         billing_details: {
//           name,
//           email,
//         },
//       });

//       // call the backend to create subscription
//       const response = await fetch(
//         "http://localhost:3001/api/payment/create-subscription",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             paymentMethod: paymentMethod?.paymentMethod?.id,
//             name,
//             email,
//             priceId: PRICING_VALUES[selectedService][0],
//           }),
//         }
//       ).then((res) => {
//         res.json();
//       });

//       const confirmPayment = await stripe?.confirmCardPayment(
//         response.clientSecret
//       );
//       console.log("Create subscription");
//       if (confirmPayment?.error) {
//         alert(confirmPayment.error.message);
//       } else {
//         alert("code run successuly");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   async function sendConfirmationEmail(
//     name,
//     last,
//     email,
//     phoneNumberWithCountry,
//     budget,
//     company,
//     timeline,
//     preferredContact,
//     examples,
//     selectedService,
//     message
//   ) {
//     try {
//       await emailjs.send(
//         "service_dqb8hgp", // Replace with your EmailJS service ID
//         "template_9gwbth9", // Replace with your EmailJS template ID
//         {
//           to_email: email, // The email address of the user
//           subject: `Service Request Confirmation - ${name} ${last}`, // Subject line of the email
//           first_name: name, // User's first name
//           last_name: last, // User's last name
//           email: email, // User's email
//           phone: phoneNumberWithCountry, // User's phone number
//           company: company, // User's Company
//           budget: budget, // User's budget range
//           timeline: timeline, // User's project timeline
//           preferredContact: preferredContact, // User's preferred contact method
//           examples: examples, // User's project examples
//           selectedService: selectedService, // Selected service from the user
//           message: message, // User's service details message
//         },
//         "fhKiTQ4MUA5DjN9GO" // Replace with your EmailJS user ID
//       );
//     } catch (error) {
//       console.error("Error sending confirmation email: ", error);
//     }
//   }



//   return (
//     <div className="bg-[#FBFCFD] isolate px-6 pt-12 pb-28  lg:px-8 ">
//       <ConnectIntro />
//       {!showBookingComponent && (
//         <form onSubmit={handleSubmit}>
//           <div className="overflow-hidden mx-auto mt-16 max-w-5xl max-sm:px-2">
//             <div className=" sm:p-6">
//               <div className="grid gap-6">
//                 <div className="col-span-6 sm:col-span-3 ">
//                   <div className="col-span-6">
//                     <label
//                       htmlFor="selected-service"
//                       className="truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 "
//                     >
//                       Service Options{" "}
//                       <span className="required-field text-red-500">*</span>
//                     </label>
//                     <select
//                       value={selectedService}
//                       onChange={(e) => setSelectedService(e.target.value)}
//                       id="selected-service"
//                       autoComplete="off"
//                       className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 pr-3.5 pl-3 py-2 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 montserrat-font bg-transparent bg-none max-sm:text-xs text-gray-900  montserrat-font "
//                     >
//                       <option value="service-options">Service Options</option>

//                       {PRICING_OPTIONS.map((option, index) => (
//                         <option key={index} value={option}>
//                           {option}
//                         </option>
//                       ))}
//                     </select>
//                     {errors.selectedService && (
//                       <span className="text-sm  error-color tracking-wider font-normal">
//                         {errors.selectedService}
//                       </span>
//                     )}
//                   </div>

//                   <div className="grid grid-cols-2 gap-6">
//                     <div>
//                       <label
//                         htmlFor="first-name"
//                         className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2"
//                       >
//                         First name{" "}
//                         <span className="required-field text-red-500">*</span>
//                       </label>

//                       <input
//                         onChange={(e) => setName(e.target.value)}
//                         required
//                         value={name}
//                         type="text"
//                         name="first-name"
//                         id="first-name"
//                         placeholder="Enter first name"
//                         autoComplete="given-name"
//                         className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                       />
//                       {errors.name && (
//                         <span className="text-sm  error-color font-normal tracking-wider">
//                           {errors.name}
//                         </span>
//                       )}
//                     </div>
//                     <div className="col-span-1">
//                       <label
//                         htmlFor="last-name"
//                         className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-2"
//                       >
//                         Last name
//                       </label>
//                       <input
//                         value={last}
//                         onChange={(e) => setLastName(e.target.value)}
//                         required
//                         type="text"
//                         name="last-name"
//                         id="last-name"
//                         placeholder="Enter last name"
//                         autoComplete="family-name"
//                         className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                       />
//                       {errors.last && (
//                         <span className="text-sm  error-color font-normal tracking-wider">
//                           {errors.last}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Phone number & Email Start */}

//                   <div>
//                     <label
//                       htmlFor="email-address"
//                       className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3 "
//                     >
//                       Email address{" "}
//                       <span className="required-field text-red-500">*</span>
//                     </label>
//                     <input
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       required
//                       type="text"
//                       name="email-address"
//                       id="email-address"
//                       placeholder="Enter email"
//                       autoComplete="email"
//                       className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                     />
//                     {errors.email && (
//                       <span className=" text-sm  error-color tracking-wider font-normal">
//                         {errors.email}
//                       </span>
//                     )}
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="phone-number"
//                       className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3"
//                     >
//                       Phone Number
//                     </label>
//                     <div className="relative mt-2.5">
//                       <div className="absolute inset-y-0 flex items-center">
//                         <select
//                           onChange={(e) => setCountry(e.target.value)}
//                           id="country"
//                           name="country"
//                           value={country}
//                           autoComplete="off"
//                           className=" h-full rounded-md border-0 bg-transparent bg-none py-0 pl-3.5 pr-2 text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm max-sm:text-xs montserrat-font"
//                         >
//                           <option value="US">US</option>
//                           <option value="CA">CA</option>
//                           <option value="EU">EU</option>
//                         </select>
//                       </div>
//                       <input
//                         value={phone}
//                         onChange={(e) => setPhone(e.target.value)}
//                         type="tel"
//                         name="phone-number"
//                         id="phone-number"
//                         placeholder="Enter phone"
//                         autoComplete="tel"
//                         className="truncate montserrat-font block w-full rounded-md border border-1 border-gray-300 px-3.5 py-2 pl-20 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 max-sm:text-xs montserrat-font"
//                       />
//                       {errors.phone && (
//                         <span className=" text-sm  error-color tracking-wider font-normal">
//                           {errors.phone}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Business Name */}

//                   <label
//                     htmlFor="company"
//                     className="block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3 "
//                   >
//                     Business Name
//                   </label>
//                   <input
//                     value={company}
//                     onChange={(e) => setCompany(e.target.value)}
//                     required
//                     type="text"
//                     name="company"
//                     id="company"
//                     autoComplete="off"
//                     placeholder="Enter company"
//                     className="truncate mt-2 block w-full rounded-md border border-gray-300 border-1 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                   />
//                   {errors.company && (
//                     <span className=" text-sm  error-color tracking-wider font-normal">
//                       {errors.company}
//                     </span>
//                   )}

//                   {/* Project Examples */}

//                   <div className="col-span-6 sm:col-span-3">
//                     <label
//                       htmlFor="project-examples"
//                       className="block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3"
//                     >
//                       Project Examples{" "}
//                     </label>
//                     <input
//                       value={examples}
//                       onChange={(e) => setExamples(e.target.value)}
//                       type="text"
//                       name="project-examples"
//                       id="project-examples"
//                       autoComplete="url"
//                       placeholder="Project Examples (e.g., www.example.com)"
//                       className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                     />
//                     {errors.examples && (
//                       <span className="text-sm  error-color tracking-wider font-normal ">
//                         {errors.examples}
//                       </span>
//                     )}
//                   </div>

//                   {/* Project Timeline & Prefered contact start*/}

//                   <div className="col-span-6 sm:col-span-3 grid grid-cols-2 gap-3">
//                     <div>
//                       <label
//                         htmlFor="project-timeline"
//                         className="truncate block text-sm max-sm:text-xs font-normal leading-6 text-gray-900 mt-3"
//                       >
//                         {isSmallScreen ? "Timeline" : "Project Timeline"}{" "}
//                         <span className="required-field text-red-500">*</span>
//                       </label>
//                       <input
//                         value={timeline}
//                         onChange={(e) => setTimeline(e.target.value)}
//                         type="text"
//                         name="project-timeline"
//                         id="project-timeline"
//                         autoComplete="off"
//                         placeholder="Estimated Duration (e.g., 3 to 4 months)"
//                         className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                       />
//                       {errors.timeline && (
//                         <span className="text-sm  error-color tracking-wider font-normal">
//                           {errors.timeline}
//                         </span>
//                       )}
//                     </div>
//                     <div>
//                       <label
//                         htmlFor="preferred-contact"
//                         className="truncate max-sm:text-xs block text-sm font-normal leading-6 text-gray-900 mt-3"
//                       >
//                         {isSmallScreen ? "Contact" : "Preferred Contact"}
//                       </label>
//                       <input
//                         value={preferredContact}
//                         onChange={(e) => setPreferedContact(e.target.value)}
//                         type="text"
//                         name="preferred-contact"
//                         id="preferred-contact"
//                         autoComplete="off"
//                         placeholder="Preferred Contact (e.g., email, phone)"
//                         className="truncate mt-2 block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                       />
//                       {errors.preferredContact && (
//                         <span className="text-sm  error-color tracking-wider font-normal">
//                           {errors.preferredContact}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Project Timeline & Prefered contact end*/}

//                   <label
//                     htmlFor="service-details"
//                     className="block max-sm:text-xs text-sm font-normal leading-6 text-gray-900 mt-3"
//                   >
//                     Details
//                   </label>
//                   <div className="mt-2.5 shadow-md sm:col-span-2">
//                     <textarea
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                       required
//                       type="text"
//                       name="service-details"
//                       id="service-details"
//                       autoComplete="off"
//                       placeholder="Service Details (provide as much information as possible)"
//                       className="block w-full rounded-md border-1 border border-gray-300 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 max-sm:text-xs sm:text-sm sm:leading-6 montserrat-font"
//                       cols="0"
//                       rows="5"
//                       maxLength="280"
//                     />
//                   </div>
//                   {errors.message && (
//                     <span className="text-sm  error-color font-normal tracking-wider">
//                       {errors.message}
//                     </span>
//                   )}
//                 </div>
//               </div>
//               {/* Step 3: Checkbox for privacy policy */}
//               <div className="col-span-6 mt-6">
//                 <label className="flex items-center ">
//                   <input
//                     type="checkbox"
//                     id="privacyPolicyCheckbox"
//                     name="privacyPolicyCheckbox"
//                     autoComplete="off"
//                     checked={privacyPolicyChecked}
//                     onChange={() =>
//                       setPrivacyPolicyChecked(!privacyPolicyChecked)
//                     }
//                     className="truncate form-checkbox h-5 w-5 accent-emerald-400"
//                   />
//                   <span className="ml-2  max-sm:text-xs text-sm text-gray-900">
//                     By selecting this, you agree to our{" "}
//                     <Link
//                       className="text-[#b41dff] max-sm:text-xs"
//                       to="/privacy"
//                     >
//                       privacy policy.
//                     </Link>
//                   </span>
//                 </label>
//               </div>
//               {/* <CardElement /> */}
//               <div className="mt-10">
//                 <button
//                   type="submit"
//                   // onClick={handleSubmit}
//                   className="block w-4/6 mx-auto rounded-md px-3.5 py-2.5 text-center text-sm font-normal text-white shadow-sm bg-[#0089f9] hover:bg-indigo-500"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </div>
//           </div>
//         </form>
//       )}
//       {isLoading && <Loader message="Submitting your form..." />}
//       {!isLoading && showSuccessMessage && (
//         <>
//           <Modals />
//         </>
//       )}
//     </div>
//   );
// }

// export default Pricing;
