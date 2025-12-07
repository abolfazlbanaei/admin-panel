import React, { useContext } from "react";
import styles from "./Header.module.css";
import { AuthContext } from "../../../context/AuthContext";

export default function Header() {
  const { user } = useContext(AuthContext);
  const avatarSrc = user?.avatar ? user.avatar : "/img/admin.jpg";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.title}>پنل مدیریت فروشگاه</div>

        <div className={styles.rightArea}>
          <div className={styles.userBox}>
            <div className={styles.userText}>
              <div className={styles.name}>
                {user?.username || user?.name || "ادیتور"}
              </div>
              <div className={styles.position}>ابوالفضل</div>
            </div>
            <img src={avatarSrc} alt="avatar" className={styles.avatar} />
          </div>
        </div>
      </div>
    </header>
  );
}
