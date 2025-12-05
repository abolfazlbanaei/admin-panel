import styles from "./Sidebar.module.css";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

function Sidebar() {
  const { user } = useContext(AuthContext);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.userBox}>
        <h3>{user?.username}</h3>
        <p>سمت : ادیتور</p>
      </div>
    </aside>
  );
}

export default Sidebar;
