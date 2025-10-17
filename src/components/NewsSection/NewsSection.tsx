"use client";

import Image from "next/image";
import { NewsSectionProps } from "@/types";
import styles from "./NewsSection.module.scss";

/**
 * News and Events section component displaying product cards
 */
export default function NewsSection({ title, items }: NewsSectionProps) {
  return (
    <section className={styles.newsSection}>
      <div className={styles.newsContainer}>
        <div className={styles.newsTitleRow}>
          <h2 className={styles.newsTitle}>{title}</h2>

          <a href="/news" className={styles.allNewsLink}>
            Все события
          </a>
        </div>

        <div className={styles.newsGrid}>
          {items.map((item) => (
            <article key={item.id} className={styles.newsCard}>
              <div className={styles.cardImageContainer}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.cardImage}
                  sizes="(max-width: 768px) 220px, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.cardMeta}>
                  {item.date && (
                    <span className={styles.cardDate}>{item.date}</span>
                  )}
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>

                <div className={styles.cardTextContent}>
                  <p className={styles.cardDescription}>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
