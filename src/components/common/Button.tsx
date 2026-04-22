import React from "react";

type ButtonVariant =
  | "addPrimary"
  | "addDefault"
  | "delete"
  | "saveActive"
  | "saveInactive";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  variant?: ButtonVariant;
  className?: string;
}

const baseClasses = `
  inline-flex items-center justify-center
  rounded-full
  border-[3px] border-[#0F172A]
  px-6 py-3
  text-base font-bold
  leading-none
  transition
  shadow-[0_4px_0_0_#0F172A]
  active:translate-y-[2px]
  active:shadow-[0_2px_0_0_#0F172A]
  disabled:cursor-not-allowed disabled:opacity-50
`;

const variantClasses: Record<ButtonVariant, string> = {
  addPrimary: `
    bg-[#7C3AED] text-white
    hover:brightness-105
  `,
  addDefault: `
    bg-[#E2E8F0] text-[#0F172A]
    hover:brightness-95
  `,
  delete: `
    bg-[#F43F5E] text-white
    hover:brightness-105
  `,
  saveActive: `
    bg-[#BEF264] text-[#0F172A]
    hover:brightness-95
  `,
  saveInactive: `
    bg-[#E2E8F0] text-[#0F172A]
    hover:brightness-95
  `,
};

export default function Button({
  type = "button",
  children,
  onClick,
  disabled = false,
  variant = "addDefault",
  className = "",
}: ButtonProps) {
  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      >
        {children}
    </button>
  );
}