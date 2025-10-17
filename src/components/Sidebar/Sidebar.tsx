"use client";

import Image from "next/image";
import {
  NavItem,
  Logo,
  Navigation,
  ContactSection,
  SearchHandle,
} from "./index";
import styles from "./Sidebar.module.scss";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const handleSidebarClick = (e: React.MouseEvent) => {
    // Prevent event bubbling to avoid closing sidebar when clicking inside
    e.stopPropagation();
  };

  const sidebarClasses = `${styles.sidebar} ${isOpen ? styles.open : ""}`;

  return (
    <>
      {/* Sidebar */}
      <aside className={sidebarClasses} onClick={handleSidebarClick}>
        {/* Header Row with Close Button and Logo */}
        <div className={styles.headerRow}>
          <Logo />
          <button
            onClick={onClose}
            className={styles.closeIcon}
            aria-label="Close menu"
            type="button"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Main Navigation */}
        <Navigation>
          <SearchHandle
            href="/search"
            icon={
              <Image
                src="/images/search.svg"
                alt="Search"
                width={16}
                height={16}
                style={{
                  filter: "brightness(0) invert(1)",
                }}
              />
            }
            placeholder="Поиск"
          />

          <NavItem href="/products" showArrow={true}>
            Продукция
          </NavItem>

          <NavItem href="/documents" showArrow={true}>
            Документы
          </NavItem>

          <NavItem href="/company" showArrow={true}>
            Компания
          </NavItem>
        </Navigation>

        {/* Contact Section */}
        <ContactSection />
      </aside>
    </>
  );
}
