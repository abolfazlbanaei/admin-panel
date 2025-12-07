import styles from "./Modal.module.css";

export default function ConfirmModal({
  title = "آیا مطمئنی؟",
  onConfirm,
  onCancel,
}) {
  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <p style={{ marginBottom: 16 }}>{title}</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button
            onClick={onConfirm}
            style={{
              background: "#ff5b6b",
              color: "#fff",
              padding: "8px 12px",
              borderRadius: 8,
            }}
          >
            بله حذف کن
          </button>
          <button
            onClick={onCancel}
            style={{ background: "#eee", padding: "8px 12px", borderRadius: 8 }}
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
