import React from "react";

interface InputProps {
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function Input({
  type = "text",
  value,
  placeholder,
  onChange,
  onKeyDown,
   className = "",
}: InputProps) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      className={`
        w-full rounded-full
        border-[3px] border-[#0F172A]
        bg-white px-5 py-3
        text-base font-bold text-[#0F172A]
        outline-none
        placeholder:text-[#94A3B8]
        ${className}
      `}
    />
  );
}