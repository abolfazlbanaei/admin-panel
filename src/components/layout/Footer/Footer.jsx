import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>© {new Date().getFullYear()} — فروشگاه شما</div>
        <div className={styles.rights}>تمامی حقوق محفوظ است</div>
      </div>
    </footer>
  );
}
