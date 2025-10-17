"use client";

import { FooterProps } from "@/types";
import styles from "./Footer.module.scss";

/**
 * Footer component with copyright and disclaimer
 */
export default function Footer({ copyright, disclaimer }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.copyright}>{copyright}</p>

        <p className={styles.disclaimer}>{disclaimer}</p>
      </div>
    </footer>
  );
}
