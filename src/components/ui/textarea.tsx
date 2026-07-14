import React from "react";

type props = {
  id: string;
  label: string;
  placeholder: string;
  errorMessage: string | undefined;
  textLength: number;
};

export default function Textarea({
  id,
  label,
  errorMessage,
  placeholder,
  textLength,
  ...rest
}: props) {
  return (
    <div className="row-span-2">
      <label
        htmlFor={id}
        className="flex flex-col gap-1 ps-4 pt-3 border border-subtle-01"
      >
        <div className="flex-1 text-secondary flex justify-between pe-4">
          <span>{label}</span> <span> {textLength}/100</span>
        </div>
        <textarea
          id={id}
          placeholder={placeholder}
          className="flex-1 focus:outline-none focus:ring-0 placeholder:text-text-placeholder"
          {...rest}
          rows={5}
        />
      </label>
      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
    </div>
  );
}
