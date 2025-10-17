"use client";

import { useState, useEffect } from "react";
import styles from "./StatusBar.module.scss";

/**
 * Status bar component mimicking mobile status bar
 */
export default function StatusBar() {
  const [currentTime, setCurrentTime] = useState("13:50");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.statusBar}>
      <div className={styles.time}>{currentTime}</div>

      <div className={styles.statusIcons}>
        <div className={styles.statusIcon}>LTE</div>

        <div className={styles.batteryIcon}>
          <div className={styles.batteryLevel}></div>
        </div>
      </div>
    </div>
  );
}
