"use client";

import Image from "next/image";
import { ButtonOpac } from "../ButtonOpac";
import { HeroBannerProps } from "@/types";
import styles from "./HeroBanner.module.scss";

/**
 * Hero banner component with blurred background image and action buttons
 */
export default function HeroBanner({
  title,
  backgroundImage,
  buttons,
}: HeroBannerProps) {
  return (
    <section className={styles.heroBanner}>
      {/* Background Video */}
      <video
        className={styles.backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/videos/r.mp4" type="video/mp4" />
      </video>

      {/* Fallback Background Image */}
      <Image
        src={backgroundImage}
        alt="Industrial equipment background"
        fill
        className={styles.backgroundImage}
        priority
        sizes="100vw"
      />

      {/* Video Overlay */}
      <div className={styles.videoOverlay}></div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{title}</h1>

        <div className={styles.buttonsScrollContainer}>
          <div className={styles.heroButtons}>
            {buttons.map((button) => (
              <ButtonOpac
                key={button.id}
                href={button.href}
                className={styles.heroButton}
              >
                {button.label}
                {button.icon && (
                  <Image
                    src="/images/arrow1.svg"
                    alt="Arrow"
                    width={12}
                    height={12}
                    className={styles.heroButtonIcon}
                  />
                )}
              </ButtonOpac>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
