import React, { useState } from "react";

// Updated SelectService component
const SelectService = ({ onNext }) => {
  const handleNext = (serviceType) => {
    console.log("Next button clicked. Field: service, Value:", serviceType);
    onNext("service", serviceType);
  };

  return (
    <div className="relative ">
      <></>
    </div>
  );
};

// Updated SelectBudget component
const SelectBudget = ({ onNext }) => {
  const [selectedBudget, setSelectedBudget] = useState([]);

  const handleCheckboxChange = (value) => {
    // Toggle the selected budget option
    setSelectedBudget((prevSelected) => {
      if (prevSelected.includes(value)) {
        return prevSelected.filter((option) => option !== value);
      } else {
        return [...prevSelected, value];
      }
    });
  };

  const handleNext = () => {
    if (selectedBudget.length > 0) {
      console.log("Next button clicked. Field: budget, Value:", selectedBudget);
      onNext("budget", selectedBudget);
    } else {
      console.log("Next button clicked, but budget is empty.");
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-white px-6 py-20 sm:py-28 lg:px-8 ">
      <div className="text-center p-8">
        <p className="mt-2 max-sm:text-[1.72rem] font-normal tracking-tighter text-gray-900 sm:text-3xl">
          What is your budget?
        </p>
        {/* Use Tailwind CSS for styling checkboxes */}
        <label className="block mt-2">
          <input
            type="checkbox"
            value="$200"
            onChange={() => handleCheckboxChange("$200")}
            checked={selectedBudget.includes("$200")}
          />
          $200 – $500 USD
        </label>
        <label className="block mt-2">
          <input
            type="checkbox"
            value="$500"
            onChange={() => handleCheckboxChange("$500")}
            checked={selectedBudget.includes("$500")}
          />
          $500 – $1,000 USD
        </label>
        <label className="block mt-2">
          <input
            type="checkbox"
            value="$1000"
            onChange={() => handleCheckboxChange("$1000")}
            checked={selectedBudget.includes("$1000")}
          />
          $1,000 – $2,000 USD
        </label>
        <label className="block mt-2">
          <input
            type="checkbox"
            value="$2000"
            onChange={() => handleCheckboxChange("$2000")}
            checked={selectedBudget.includes("$2000")}
          />
          More than $2,000 USD
        </label>

        <button onClick={handleNext} className="mt-4">
          Continue
        </button>
      </div>
    </div>
  );
};

// Update BookConsultation component

const BookConsultation = () => {
  return (
    <div>
      <p>Great! Let's connect you with a pro.</p>
      <p>
        Book free consultation call with our network of experienced developers.
      </p>
      <p>
        Your pro will discuss your needs and provide a quote for customizing
        your template.
      </p>
      <p>Typical price: $300 – $2,000 USD.</p>

      {/* Embed Calendly with an iframe */}
      <div className="overflow-auto md:overflow-hidden">
        <iframe
          title="Calendly Booking"
          width="100%"
          height="500"
          src="https://calendly.com/bookings-iserviceweb/30min?month=2023-12"
          // frameBorder="0"
        ></iframe>
      </div>
    </div>
  );
};

const PricingSteps = ({ onNext }) => {
  const [step, setStep] = useState(1);

  const handleNext = (field, value) => {
    setStep((prevStep) => prevStep + 1);

    if (onNext) {
      onNext(field, value);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <SelectService onNext={handleNext} />;
      case 2:
        return <SelectBudget onNext={handleNext} />;
      case 3:
        return <BookConsultation />;
      default:
        return null;
    }
  };

  return <div>{renderStep()}</div>;
};

export default PricingSteps;
