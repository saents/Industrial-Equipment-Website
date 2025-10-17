"use client";

import Image from "next/image";
import styles from "./Logo.module.scss";

interface LogoProps {
  className?: string;
}

/**
 * Logo component for sidebar
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`${styles.logoSection} ${className}`}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={57}
            height={36}
            priority
          />
        </div>
        <div className={styles.logoTitle}>
          <div>Реле и</div>
          <div>автоматика</div>
        </div>
      </div>
    </div>
  );
}
