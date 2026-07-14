import React from "react";

type props = {
  id: string;
  label: string;
  placeholder: string;
  type?: string | undefined;
  errorMessage: string | undefined;
};

export default function Input({
  id,
  label,
  errorMessage,
  type = "text",
  placeholder,
  ...rest
}: props) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex flex-col gap-1 px-4 py-3 border border-subtle-01"
      >
        <span className="flex-1 text-secondary">{label}</span>
        <input
          id={id}
          placeholder={placeholder}
          type={type}
          className="flex-1 focus:outline-none focus:ring-0 placeholder:text-text-placeholder"
          {...rest}
        />
      </label>
      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
    </div>
  );
}
