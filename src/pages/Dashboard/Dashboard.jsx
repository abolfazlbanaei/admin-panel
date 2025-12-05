import { useState, useContext, useEffect } from "react";
import { productContext } from "../../context/ProductContext";
import styles from "./Dashboard.module.css";
import Header from "../../components/layout/Header/Header";
import Sidebar from "../../components/layout/Sidebar/Sidebar";
import Footer from "../../components/layout/Footer/Footer";
import ProductSearch from "../../components/products/ProductSearch";
import ProductTable from "../../components/products/ProductTable";
import ProductPagination from "../../components/products/ProductPagination";

function Dashboard() {
  const { getProducts } = useContext(productContext);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    getProducts(1);
  }, []);

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.main}>
        <Sidebar />

        <div className={styles.content}>
          <div className={styles.top}>
            <ProductSearch />

            <button
              className={styles.addBtn}
              onClick={() => setShowCreate(true)}
            >
              افزودن محصول
            </button>
          </div>

          <ProductTable />
          <ProductPagination />

          {showCreate && (
            <ProductCreateModal onClose={() => setShowCreate(false)} />
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Dashboard;
