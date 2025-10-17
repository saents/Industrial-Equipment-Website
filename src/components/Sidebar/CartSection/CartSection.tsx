"use client";

import Image from "next/image";
import styles from "./CartSection.module.scss";

interface CartSectionProps {
  href?: string;
  status?: string;
  className?: string;
}

/**
 * Cart section component for sidebar
 */
export default function CartSection({
  href = "/cart",
  status = "Пусто",
  className = "",
}: CartSectionProps) {
  return (
    <div className={`${styles.cartWrapper} ${className}`}>
      <div className={styles.cartSection}>
        <a href={href} className={styles.cartItem}>
          <Image
            src="/images/cart.svg"
            alt="Cart"
            width={16}
            height={16}
            className={styles.cartIcon}
          />
          <span>Корзина</span>
          <span className={styles.cartStatus}>{status}</span>
        </a>
      </div>
    </div>
  );
}
