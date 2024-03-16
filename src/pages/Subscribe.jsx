

// ! START OF FORM TRANSFER BELOW HERE !

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
// stripe
import { useElements, useStripe, CardElement, PaymentElement } from "@stripe/react-stripe-js";

import { db } from "../FirebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import emailjs from "emailjs-com";
import Loader from "../components/Loader";
import { Link } from "react-router-dom";
import Modals from "../components/Modals";
import ConnectIntro from "../components/ConnectIntro";
import BookConsultation from "../components/BookConsultation";
import checkoutBackground from '../assets/checkoutBackground.jpg';
const PRICING_OPTIONS = [
  "Starter($20/Mo or $240/yr)",
  "Standard ($40/Mo or $480/yr)",
  "Premium ($60/Mo or $720/yr)",
];

const MAP_PRICING  = {
    "Starter": "Starter($20/Mo or $240/yr)",
    "Standard": "Standard ($40/Mo or $480/yr)",
    "Premium": "Premium ($60/Mo or $720/yr)"
}

const PRICING_VALUES = {
  "Starter($20/Mo or $240/yr)": [
    "price_1OSQa5JIuFCCTBU9Ss0BnzNy",
    "price_1OfTOXJIuFCCTBU9RL3Kc7m1",
  ],
  "Standard ($40/Mo or $480/yr)": [
    "price_1OfTMbJIuFCCTBU914D48xbg",
    "price_1OfTQrJIuFCCTBU9K8hk2vEb",
  ],
  "Premium ($60/Mo or $720/yr)": [
    "price_1OfTnKJIuFCCTBU9fP6Ib2bH",
    "price_1OfTnqJIuFCCTBU9JRsfpgtl",
  ],
};

function Pricing() {
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);
  const database = collection(db, "formSubmit");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showBookingComponent, setShowBookingComponent] = useState(false);
  const location = useLocation();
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
  const [selectedService, setSelectedService] = useState(MAP_PRICING[location.state.SelectedServiceName]);
  const [privacyPolicyChecked, setPrivacyPolicyChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    last: "",
    email: "",
    message: "",
  });
  const [isMonthly, setIsMonthly] = useState(location.state.isMonthly);
  const stripe = useStripe();
  const elements = useElements();
  const phoneNumberWithCountry = `${country}-${phone}`;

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

  async function handleSubmit(e) {
    console.log("Form submitted!");
    e.preventDefault();
    let inputErrors = {
      name: "",
      email: "",
    };

    // Check for input errors
    if (name === "") {
      inputErrors.name = "Please enter your first name.";
    }
    if (email === "") {
      inputErrors.email = "Please enter your email.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      inputErrors.email = "Please enter a valid email address.";
    }
    // if (message === "") {
    //   inputErrors.message = "Please enter a your service details.";
    // }
    if (!privacyPolicyChecked) {
      inputErrors.privacyPolicyChecked =
        "Please agree to our privacy policy before submitting.";
      alert("Please agree to our privacy policy before submitting.");
    }
    // Displays input errors
    if (
      inputErrors.name ||
      inputErrors.email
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
          preferredContact: "",
          examples: "",
          selectedService: "",
          message: "",
        });
      }, 10000); // clear errors after 10 seconds
      return;
    }

    setIsLoading(true);
    await createSubscription();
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

  const createSubscription = async () => {
    try {
      // create a payment method
      const paymentMethod = await stripe?.createPaymentMethod({
        type: "card",
        card: elements?.getElement(CardElement),
        billing_details: {
          name,
          email,
        },
      });

      // call the backend to create subscription
      const response = await (await fetch(
        "http://localhost:3001/api/payment/create-subscription",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            paymentMethod: paymentMethod?.paymentMethod?.id,
            name,
            email,
            priceId:
              PRICING_VALUES[selectedService][isMonthly ? 0 : 1],
          }),
        }
      )).json();
      const confirmPayment = await stripe?.confirmCardPayment(
        response.clientSecret
      );
      if (confirmPayment?.error) {
        alert(confirmPayment.error.message);
      } else {
        alert("code run successuly");
      }
    } catch (error) {
      console.log(error);
    }
  };


  const options = {
    style: {
      base: {
        fontSize: '14px',
        fontWeight: 400,
        color: '#424770',
        fontFamily: "'Montserrat', sans-serif",
        padding: "10px",
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  }
  return (
    <div className="bg-[#FBFCFD] isolate px-6 pt-12 pb-28  lg:px-8 ">
        <div className="relative mx-auto w-full bg-white">
  <div className="grid min-h-screen grid-cols-10">
    <div className="col-span-full py-6 px-4 sm:py-12 lg:col-span-6 lg:py-24">
      <div className="mx-auto w-full max-w-lg">
        <h1 className="relative text-2xl font-medium text-gray-700 sm:text-3xl">Secure Checkout<span className="mt-2 block h-1 w-10 bg-teal-600 sm:w-20"></span></h1>
        <form onSubmit={handleSubmit} className="mt-10 flex flex-col space-y-4 montserrat-font">
          <div>
            <label for="email" className="text-xs font-semibold text-gray-500">Email</label>
          <input type="email" id="email" 
          name="email" 
          className="mt-1 block w-full rounded border-gray-300 bg-gray-50 py-3 px-4 text-sm placeholder-gray-300 shadow-sm outline-none"
          onChange={(e) => setEmail(e.target.value)}
          value={email} />
          </div>
          <div>
            <label for="name" className="text-xs font-semibold text-gray-500">Name</label>
          <input type="text" 
          id="name" 
          name="nane" 
          className="mt-1 block w-full rounded border-gray-300 bg-gray-50 py-3 px-4 text-sm placeholder-gray-300 shadow-sm outline-none"
          onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="relative">
            <label for="card-number" className="text-xs font-semibold text-gray-500">Card</label>
            <div className="mt-2">
              <CardElement options={options} />
            </div>
          </div>
        <button type="submit" className="mt-4 inline-flex w-full items-center justify-center rounded bg-teal-600 py-2.5 px-4 text-base font-semibold tracking-wide text-white  outline-none ring-offset-2 transition  sm:text-lg">Place Order</button>
        <p className="mt-10 text-center text-sm font-semibold text-gray-500">By placing this order you agree to the <a href="#" className="whitespace-nowrap text-teal-400 underline hover:text-teal-600">Terms and Conditions</a></p>
        </form>
      </div>
    </div>
    <div className="relative col-span-full flex flex-col py-6 pl-8 pr-4 sm:py-12 lg:col-span-4 lg:py-24 montserrat-font">
      <h2 className="sr-only">Order summary</h2>
      <div>
        <img src={checkoutBackground} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-teal-800 to-teal-400 opacity-95"></div>
      </div>
      <div className="relative">
        <ul className="space-y-5">
          <li className="flex justify-between">
            <div className="inline-flex">
              <div className="ml-3">
                <p className="text-base font-semibold text-white">Nano Titanium Hair Dryer</p>
                <p className="text-sm font-medium text-white text-opacity-80">Pdf, doc Kindle</p>
              </div>
            </div>
            <p className="text-sm font-semibold text-white">$260.00</p>
          </li>
        </ul>
        <div className="my-5 h-0.5 w-full bg-white bg-opacity-30"></div>
        <div className="space-y-2">
          <p className="flex justify-between text-lg font-bold text-white"><span>Total price:</span><span>$510.00</span></p>
          <p className="flex justify-between text-sm font-medium text-white"><span>Vat: 10%</span><span>$55.00</span></p>
        </div>
      </div>
      <div className="relative mt-10 text-white">
        <h3 className="mb-5 text-lg font-bold">Support</h3>
        <p className="text-sm font-semibold">+01 653 235 211 <span className="font-light">(International)</span></p>
        <p className="mt-1 text-sm font-semibold">support@nanohair.com <span className="font-light">(Email)</span></p>
        <p className="mt-2 text-xs font-medium">Call us now for payment related issues</p>
      </div>
      <div className="relative mt-10 flex">
        <p className="flex flex-col"><span className="text-sm font-bold text-white">Money Back Guarantee</span><span className="text-xs font-medium text-white">within 30 days of purchase</span></p>
      </div>
    </div>
  </div>
</div>

          

      {isLoading && <Loader message="Submitting your form..." />}
      {!isLoading && showSuccessMessage && (
        <>
          <Modals />
        </>
      )}
    </div>
  );
}

export default Pricing;
