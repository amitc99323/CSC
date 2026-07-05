"use client";
import React from "react";
import clsx from "clsx";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string | false;
};

export default function Input({ label, error, className, ...rest }: Props) {
  return (
    <div className={clsx("flex flex-col", className)}>
      {label && <label className="text-sm mb-1 font-medium">{label}</label>}
      <input className={clsx("px-3 py-2 rounded-md border focus:ring-2 focus:ring-[var(--color-primary)] outline-none", error && "border-danger")} {...rest} />
      {error && <p className="text-danger text-sm mt-1">{error}</p>}
    </div>
  );
}
