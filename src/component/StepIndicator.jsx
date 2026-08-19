import React from "react";

function StepIndicator({ currentStep }) {
  const steps = [
    "Basic Info",
    "Employment",
    "Compensation",
    "Insurance",
    "Compliance",
    "Contract",
  ];

  return (
    <div className="stepper-container">

      {steps.map((step, index) => (

        <React.Fragment key={index}>

          <div className="step-item">

            <div
              className={`step-circle ${
                currentStep >= index + 1 ? "active" : ""
              }`}
            >
              {index + 1}
            </div>

            <p>{step}</p>

          </div>

          {index !== steps.length - 1 && (

            <div
              className={`step-line ${
                currentStep > index + 1 ? "active" : ""
              }`}
            ></div>

          )}

        </React.Fragment>

      ))}

    </div>
  );
}

export default StepIndicator;