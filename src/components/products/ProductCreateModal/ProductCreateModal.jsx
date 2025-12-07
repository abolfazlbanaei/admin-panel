import { useState, useContext, useEffect } from "react";
import styles from "./ProductCreateModal.module.css";
import { productContext } from "../../../context/ProductContext";

export default function ProductCreateModal({ onClose, product = null }) {
  const { createProduct, updateProduct } = useContext(productContext);
  const [name, setName] = useState(product?.name ?? "");
  const [stock, setStock] = useState(product?.stock ?? 0);
  const [price, setPrice] = useState(product?.price ?? 0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(product?.name ?? "");
    setStock(product?.stock ?? 0);
    setPrice(product?.price ?? 0);
  }, [product]);

  const onSave = async () => {
    setSaving(true);
    try {
      if (product) await updateProduct(product.id ?? product._id, { name, stock, price });
      else await createProduct({ name, stock, price });
      alert(product ? "ویرایش شد" : "ایجاد شد");
      onClose();
    } catch (err) {
      alert("خطا، دوباره تلاش کنید");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <h3>{product ? "ویرایش محصول" : "افزودن محصول"}</h3>
        <div className={styles.row}>
          <label>نام کالا</label>
          <input value={name} onChange={(e)=>setName(e.target.value)} />
        </div>
        <div className={styles.row}>
          <label>موجودی</label>
          <input type="number" value={stock} onChange={(e)=>setStock(Number(e.target.value))} />
        </div>
        <div className={styles.row}>
          <label>قیمت</label>
          <input type="number" value={price} onChange={(e)=>setPrice(Number(e.target.value))} />
        </div>

        <div className={styles.actions}>
          <button onClick={onSave} disabled={saving}>{saving ? "در حال ذخیره..." : (product ? "ثبت تغییرات" : "ایجاد")}</button>
          <button className={styles.cancel} onClick={onClose}>انصراف</button>
        </div>
      </div>
    </div>
  );
}
