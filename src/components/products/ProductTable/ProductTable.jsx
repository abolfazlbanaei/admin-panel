import { useContext, useState } from "react";
import styles from "./ProductTable.module.css";
import { productContext } from "../../../context/ProductContext";
import { NotificationContext } from "../../../context/NotificationContext";
import ProductCreateModal from "../ProductCreateModal/ProductCreateModal";
import ConfirmModal from "../../ui/Modal/ConfirmModal";

export default function ProductTable() {
  const { products, deleteProduct } = useContext(productContext);
  const { show } = useContext(NotificationContext);

  const [editing, setEditing] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const handleDelete = async (p) => {
    try {
      await deleteProduct(p.id ?? p._id);
      show("محصول حذف شد.", "success");
      setConfirm(null);
    } catch (err) {
      show("حذف ناموفق بود.", "error");
    }
  };

  return (
    <div className={styles.tableBox}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>نام کالا</th>
            <th>موجودی</th>
            <th>قیمت</th>
            <th>شناسه کالا</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {products?.length ? (
            products.map((p) => (
              <tr key={p.id ?? p._id}>
                <td className={styles.nameCol}>{p.name}</td>
                <td>{p.stock ?? "-"}</td>
                <td>{(Number(p.price) || 0).toLocaleString()} تومان</td>
                <td className={styles.id}>{p.id ?? p._id}</td>
                <td className={styles.actions}>
                  <button className={styles.edit} onClick={() => setEditing(p)}>
                    ✏️
                  </button>
                  <button className={styles.del} onClick={() => setConfirm(p)}>
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: 30 }}>
                داده‌ای موجود نیست
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {editing && (
        <ProductCreateModal
          product={editing}
          onClose={() => setEditing(null)}
        />
      )}
      {confirm && (
        <ConfirmModal
          title={`آیا از حذف ${confirm.name} مطمئنی؟`}
          onConfirm={() => handleDelete(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
