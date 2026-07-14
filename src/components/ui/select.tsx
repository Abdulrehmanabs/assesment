import React from "react";

type props = {
  id: string;
  label: string;
  options: string[];
};

export default function Select({
  id,
  label,
  options,
  ...rest
}: props) {
  return (
    <div className="px-4 py-3 border border-subtle-01!">
      <label htmlFor={id} className="flex flex-col gap-1">
        <span className="flex-1 text-secondary">{label}</span>
        <select id={id} {...rest} className="-ms-1 focus:outline-none">
          {options.map((item) => {
            return <option key={item} value={item}>{item}</option>;
          })}
        </select>
      </label>
    </div>
  );
}
