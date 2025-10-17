"use client";

import { useState } from "react";
import Image from "next/image";
import { HeaderProps } from "@/types";
import styles from "./Header.module.scss";

/**
 * Header component with logo, search bar, and navigation icons
 */
export default function Header({ searchConfig, onMenuToggle }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchConfig.onSearch(searchQuery.trim());
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        {/* Logo */}
        <div className={styles.logo}>
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={57}
            height={36}
            className={styles.logoImage}
          />
        </div>

        {/* Divider */}
        <div className={styles.divider}></div>

        {/* Search Bar */}
        <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
          <Image
            src="/images/search.svg"
            alt="Search"
            width={16}
            height={16}
            className={styles.searchIcon}
          />
          <input
            type="text"
            name="searchQuery"
            id="searchQuery"
            className={styles.searchInput}
            placeholder={searchConfig.placeholder}
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search"
          />
        </form>

        {/* Divider */}
        <div className={styles.divider}></div>

        {/* Shopping Cart Icon */}
        <div className={styles.cartIcon}>
          <Image
            src="/images/cart.svg"
            alt="Shopping cart"
            width={24}
            height={24}
            className={styles.cartImage}
          />
        </div>

        {/* Divider */}
        <div className={styles.divider}></div>

        {/* Hamburger Menu Icon */}
        <button
          className={styles.menuButton}
          onClick={onMenuToggle}
          aria-label="Toggle menu"
          type="button"
        >
          <svg
            className={styles.hamburgerIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
