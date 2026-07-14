import { ReactNode } from "react";
import { ArrowRight } from "../icons/arrow-right";

type props = {
  className?: string;
  children: ReactNode;
  disabled?: boolean;
};

export default function Button({
  children,
  className,
  disabled = false,
}: props) {
  return (
    <button
      disabled={disabled}
      className={`mx-auto p-4 flex bg-button-primary text-white font-bold ${className}`}
    >
      {children}
      <ArrowRight className="ms-4" />
    </button>
  );
}
