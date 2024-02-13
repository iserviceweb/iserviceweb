// import React, { useState, useEffect } from "react";
// import { loadStripe } from '@stripe/stripe-js';
// const stripe = await loadStripe('pk_test_51OPoXWJIuFCCTBU9VQf2BF9HTo5JDFvWKqMKNE39j1C9y2z9qJJrmiZerGczPVczSAritphjUhL0rtjcHaMuf2Rn00ntnHt49a');
// const SubscriptionForm = ({ interval, amount }) => {
//   const [cardElement, setCardElement] = useState(null);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     // Load Stripe.js and create elements
//     const intializeStripe = async () => {
//       const {clientSecret} = await response.json();
//       const appearance = { /* appearance */ };
//       const options = { /* options */ };
//       const elements = stripe.elements({ clientSecret, appearance });
//       const paymentElement = elements.create('payment', options);
//       paymentElement.mount('#card-element');
//       // Create an instance of Elements
//       setCardElement(paymentElement);
//     };

//     intializeStripe();
//   }, []);

//   const subscribe = async () => {
//     try {
//       console.log("Start token");

//       stripe.createPaymentMethod({
//         type: "card",
//         card : cardElement,
//       });

//       //confirmCardPayment

//       console.log(res);
//       const response = await fetch(
//         "http://127.0.0.1:3001/api/payment/subscribe",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ amount, interval }),
//         }
//       );

//       const result = await response.json();

//       if (response.ok) {
//         setMessage(result.message);
//       } else {
//         setError(result.error);
//       }
//     } catch (error) {
//       console.error("Error:", error.message);
//       setError("An error occurred while processing your request.");
//     }
//   };

//   return (
//     <div
//       style={{
//         position: "fixed",
//         left: "50%",
//         right: 0,
//         bottom: 0,
//         top: "50%",
//         zIndex: 9999,
//         backgroundColor: "#fff",
//         width: "50%",
//         height: "50%",
//         transform: "translate(-50%, -50%)",
//       }}
//     >
//       <h2>Subscription Form</h2>
//       <form>
//         <label htmlFor="card-element">Credit Card Information:</label>
//         <div id="card-element"></div>
//         <button type="button" onClick={subscribe}>
//           Subscribe
//         </button>
//       </form>

//       {message && <p style={{ color: "green" }}>{message}</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// };

// export default SubscriptionForm;
