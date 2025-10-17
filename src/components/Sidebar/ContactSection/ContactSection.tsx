"use client";

import NavItem from "../NavItem/NavItem";
import styles from "./ContactSection.module.scss";

interface ContactInfo {
  phone: string;
  description?: string;
}

interface ContactSectionProps {
  menuItems?: Array<{
    href: string;
    label: string;
  }>;
  contactInfo?: ContactInfo[];
  email?: string;
  className?: string;
}

/**
 * Contact section component for sidebar
 */
export default function ContactSection({
  menuItems = [
    { href: "/order-delivery", label: "Заказ и доставка" },
    { href: "/price-list", label: "Прайс-лист" },
  ],
  contactInfo = [
    { phone: "8 800 250-84-45", description: "бесплатно по России" },
    { phone: "7 495 921-22-62" },
  ],
  email = "info@rele.ru",
  className = "",
}: ContactSectionProps) {
  return (
    <div className={`${styles.contactSection} ${className}`}>
      {/* Contact Menu Items */}
      <div className={styles.contactMenuItems}>
        {menuItems.map((item, index) => (
          <NavItem key={index} href={item.href} showArrow={true}>
            {item.label}
          </NavItem>
        ))}
      </div>

      {/* Divider */}
      <div className={styles.divider}></div>

      {/* Contact Info Placeholders */}
      <div className={styles.contactInfo}>
        {contactInfo.map((info, index) => (
          <div key={index}>
            <div className={styles.phoneNumber}>{info.phone}</div>
            {info.description && (
              <div className={styles.phoneDescription}>{info.description}</div>
            )}
          </div>
        ))}

        {email && (
          <a href={`mailto:${email}`} className={styles.email}>
            {email}
          </a>
        )}
      </div>
    </div>
  );
}
