import React, { useState, useContext } from "react";
import styles from "./ProductSearch.module.css";
import { productContext } from "../../../context/ProductContext";

export default function ProductSearch() {
  const { searchProducts } = useContext(productContext);
  const [q, setQ] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    searchProducts((q || "").trim());
  };

  return (
    <form className={styles.searchWrap} onSubmit={onSubmit}>
      <div className={styles.searchBox}>
        <input
          className={styles.input}
          placeholder="جستجو کالا..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button type="submit" className={styles.btn}>🔍</button>
      </div>
    </form>
  );
}
