import styles from "./Header.module.css"
// import LogoImg from "../../img/logo.png";

function Header() {
  return (
    <header className={styles.header}>
      <div>
        {/* <img src={LogoImg} alt="" /> */}
        <h1>پنل مدیریت فروشگاه</h1>
      </div>
    </header>
  )
}

export default Header