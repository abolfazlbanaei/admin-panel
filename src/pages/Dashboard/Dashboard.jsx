import React, { useState, useContext, useEffect } from "react";
import { productContext } from "../../context/ProductContext";
import styles from "./Dashboard.module.css";
import Header from "../../components/layout/Header/Header";
import Footer from "../../components/layout/Footer/Footer";
import ProductTable from "../../components/products/ProductTable/ProductTable";
import ProductPagination from "../../components/products/ProductPagination/ProductPagination";
import ProductCreateModal from "../../components/products/ProductCreateModal/ProductCreateModal";
import ProductSearch from "../../components/products/ProductSearch/ProductSearch";
import { NotificationContext } from "../../context/NotificationContext";

export default function Dashboard() {
  const { getProducts } = useContext(productContext);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    getProducts(1);
  }, [getProducts]);

  return (
    <div className={styles.page}>
      <Header />

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <button className={styles.addBtn} onClick={() => setShowCreate(true)}>افزودن محصول</button>
          <ProductSearch />
        </div>

        <h2 className={styles.title}>مدیریت کالا</h2>

        <div className={styles.tableWrap}>
          <ProductTable />
        </div>

        <ProductPagination />
      </div>

      <Footer />

      {showCreate && <ProductCreateModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
