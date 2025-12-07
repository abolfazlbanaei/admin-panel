import { useContext } from "react";
import styles from "./Notification.module.css";
import { NotificationContext } from "../../../context/NotificationContext";

export default function Notification() {
  const { notice, hide } = useContext(NotificationContext);

  return notice ? (
    <div className={`${styles.box} ${styles[notice.type]}`} onClick={hide}>
      <div className={styles.text}>{notice.text}</div>
      <button className={styles.close}>&times;</button>
    </div>
  ) : null;
}
