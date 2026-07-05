import React, { ReactNode } from "react";
import clsx from "clsx";

export default function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("bg-white rounded-md shadow-sm p-4", className)}>
      {children}
    </div>
  );
}
