"use client";

import { ReactNode } from "react";
import styles from "./Navigation.module.scss";

interface NavigationProps {
  children: ReactNode;
  className?: string;
}

/**
 * Navigation wrapper component for sidebar
 */
export default function Navigation({
  children,
  className = "",
}: NavigationProps) {
  return (
    <nav className={`${styles.navSection} ${className}`} role="navigation">
      {children}
    </nav>
  );
}
