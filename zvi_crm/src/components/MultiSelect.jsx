import * as React from "react";

export function MultiSelect({ optionsString, selected, onChange, isShow }) {
  // Convert optionsString into an array of options
  const getSelectOptions = (optionsString) => {
    return optionsString
      .split("\n")
      .filter(Boolean)
      .map((option, index) => ({
        label: option.trim(),
        value: `option-${index}`, // Unique identifier
      }));
  };

  const options = getSelectOptions(optionsString);

  const handleSelect = (option) => {
    const isSelected = selected.some((item) => item.value === option.value);
    if (option.label == "Not Applicable") {
      onChange([option]);
    } else if (isSelected) {
      onChange(selected.filter((item) => item.value !== option.value && item.value !== "Not Applicable"));
    } else {
      onChange([...selected.filter((item) => item.label !== "Not Applicable"), option]);
    }
  };

  return (
    <div
      className={`ring-1 ring-black rounded-md p-2 bg-white max-h-60 overflow-y-auto ${
        isShow ? "opacity-50 bg-300 cursor-not-allowed pointer-events-none" : ""
      }`}
      style={{ width: "100%" }} // Adjust width as needed
    >
      {options.map((option) => {
        const isSelected = selected.some((item) => item.value === option.value);
        return (
          <button
            key={option.value}
            disabled={isShow}
            className={`w-full text-left px-2 py-0 mb-1 cursor-pointer ${
              isSelected
                ? "bg-gray-950 text-white hover:bg-gray-800"
                : "bg-white hover:bg-gray-200"
            } ${isShow ? "cursor-not-allowed hover:cursor-not-allowed" : ""}`}
            onClick={() => handleSelect(option)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
