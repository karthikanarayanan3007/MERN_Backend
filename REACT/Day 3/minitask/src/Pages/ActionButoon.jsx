import React from "react";

const ActionButton = ({ variant, children }) => {
  const buttonColor =
    variant === "primary" ? "bg-blue-600" : "bg-red-600";

  return (
    <button
      className={`rounded-lg px-4 py-2 font-bold text-white ${buttonColor}`}
    >
      {children}
    </button>
  );
};

export default ActionButton;