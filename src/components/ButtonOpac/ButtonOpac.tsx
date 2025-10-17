"use client";

import { ReactNode } from "react";
import styles from "./ButtonOpac.module.scss";

interface ButtonOpacProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
}

/**
 * Reusable button component with opacity styling
 */
export default function ButtonOpac({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}: ButtonOpacProps) {
  const buttonClasses = `${styles.buttonOpac} ${className}`;

  if (href) {
    return (
      <a href={href} className={buttonClasses} aria-disabled={disabled}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClasses}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
