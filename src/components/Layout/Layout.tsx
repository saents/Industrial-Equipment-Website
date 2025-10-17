"use client";

import { useEffect } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import CartSection from "../Sidebar/CartSection/CartSection";
import styles from "./Layout.module.scss";

interface LayoutProps {
  children: React.ReactNode;
  sidebarOpen?: boolean;
  onSidebarClose?: () => void;
  onMenuToggle?: () => void;
}

/**
 * Main layout component with header, sidebar and content area
 */
export default function Layout({
  children,
  sidebarOpen = false,
  onSidebarClose,
  onMenuToggle,
}: LayoutProps) {
  useEffect(() => {
    // Mobile detection could be used for future enhancements
    const checkMobile = () => {
      // Currently not used but kept for future mobile-specific logic
    };

    if (typeof window !== "undefined") {
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, []);

  const closeSidebar = () => {
    if (onSidebarClose) {
      onSidebarClose();
    }
  };

  const handleSearch = (query: string) => {
    console.log("Search query:", query);
    // Implement search logic here
  };

  const headerSearchConfig = {
    placeholder: "Поиск",
    onSearch: handleSearch,
  };

  return (
    <div className={styles.layout}>
      {/* Mobile Header */}
      <div
        className={`${styles.mobileHeader} ${sidebarOpen ? styles.hidden : ""}`}
      >
        <Header searchConfig={headerSearchConfig} onMenuToggle={onMenuToggle} />
      </div>

      <div
        className={`${styles.sidebarContainer} ${sidebarOpen ? styles.open : ""}`}
      >
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <CartSection />
      </div>

      <main className={styles.mainContent}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
