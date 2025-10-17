"use client";

import { ReactNode } from "react";
import styles from "./SearchHandle.module.scss";

interface SearchHandleProps {
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  placeholder?: string;
  className?: string;
}

/**
 * Search handle component for sidebar
 */
export default function SearchHandle({
  href = "/search",
  onClick,
  icon,
  placeholder = "Поиск",
  className = "",
}: SearchHandleProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  if (href) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={`${styles.searchHandle} ${className}`}
        role="search"
        aria-label="Search"
      >
        <span className={styles.searchText}>{placeholder}</span>
        {icon && <span className={styles.searchIcon}>{icon}</span>}
      </a>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`${styles.searchHandle} ${className}`}
      role="search"
      aria-label="Search"
      type="button"
    >
      <span className={styles.searchText}>{placeholder}</span>
      {icon && <span className={styles.searchIcon}>{icon}</span>}
    </button>
  );
}
