import { useContext } from "react";
import styles from "./ProductPagination.module.css";
import { productContext } from "../../../context/ProductContext";

export default function ProductPagination() {
  const { pagination, getProducts } = useContext(productContext);
  const pages = Math.max(
    1,
    Math.ceil((pagination.total || 1) / (pagination.limit || 10))
  );
  const cur = pagination.page || 1;

  const onGo = (p) => getProducts(p);

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        {Array.from({ length: pages }).map((_, i) => {
          const n = i + 1;
          return (
            <button
              key={n}
              className={`${styles.dot} ${n === cur ? styles.active : ""}`}
              onClick={() => onGo(n)}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
}
