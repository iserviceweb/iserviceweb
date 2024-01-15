// import React, { useState, useEffect } from "react";
// import { loadStripe } from "react-stripe-js";
// import { Elements, PaymentElement } from "@stripe/react-stripe-js";
// import BookConsultation from "../components/BookConsultation";
// import PricingCards from "../components/PricingCards";

// const stripePromise = loadStripe(
//   "pk_test_51OPoXWJIuFCCTBU9VQf2BF9HTo5JDFvWKqMKNE39j1C9y2z9qJJrmiZerGczPVczSAritphjUhL0rtjcHaMuf2Rn00ntnHt49a"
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
