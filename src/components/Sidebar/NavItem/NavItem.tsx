"use client";

import { ReactNode } from "react";
import Image from "next/image";
import styles from "./NavItem.module.scss";

interface NavItemProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  showArrow?: boolean;
  className?: string;
}

/**
 * Reusable navigation item component for sidebar
 */
export default function NavItem({
  href,
  children,
  icon,
  showArrow = false,
  className = "",
}: NavItemProps) {
  return (
    <a href={href} className={`${styles.navItem} ${className}`}>
      <div className={styles.navItemContent}>
        {icon && <span className={styles.navIcon}>{icon}</span>}
        <span>{children}</span>
      </div>
      {showArrow && (
        <div className={styles.navArrow}>
          <Image src="/images/arrow.svg" alt="Arrow" width={16} height={16} />
        </div>
      )}
    </a>
  );
}
