
import React from "react";

const SelectOptionTvc = ({
  label,
  name,
  options = [],
  value,
  onChange,
  disabled,
}) => {
  // Handle both array or string options safely
  const parsedOptions =
    typeof options === "string"
      ? options
          .split("\n")
          .filter((opt) => opt.trim() !== "")
          .map((opt) => ({ value: opt.trim(), label: opt.trim() }))
      : options;

  const handleChange = (e) => {
    // bubble event to parent properly
    onChange({
      target: {
        name,
        value: e.target.value,
      },
    });
  };

  return (
    <div className="flex flex-col">
      {label && (
        <label className="text-gray-700 text-sm font-medium mb-1">
          {label}
        </label>
      )}
      <select
        name={name}
        value={value || ""}
        onChange={onChange} // pass original event
        disabled={disabled}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-100 mb-3"
      >
        <option value="">-- Select --</option>
        {parsedOptions.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectOptionTvc;
