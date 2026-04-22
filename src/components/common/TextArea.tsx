import React from "react";

interface TextAreaProps {
  value: string;
  placeholder?: string;
  rows?: number;
  cols?: number;
  onChange: (value: string) => void;
  className?: string;
}

export default function TextArea({
  value,
  placeholder,
  rows = 6,
  cols = 40,
  onChange,
  className = "",
}: TextAreaProps) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      rows={rows}
      cols={cols}
      onChange={(e) => onChange(e.target.value)}
      className={`
        w-full rounded-3xl
        border-[3px] border-[#0F172A]
        bg-white px-5 py-4
        text-base font-normal text-[#0F172A]
        outline-none
        placeholder:text-[#94A3B8]
        resize-none
        ${className}
      `}
    />
  );
}