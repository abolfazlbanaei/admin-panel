import { createContext, useState, useCallback } from "react";
import axiosClient from "../api/axiosClient";

export const productContext = createContext();

function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const getProducts = useCallback(async (page = 1, q = "") => {
    setLoading(true);
    try {
      const url = `/products?page=${page}&limit=10${
        q ? `&search=${encodeURIComponent(q)}` : ""
      }`;
      const res = await axiosClient.get(url);
      const raw = res.data;

      const dataArray =
        raw.data ??
        raw.products ??
        (Array.isArray(raw) ? raw : raw.items ?? []);
      setProducts(Array.isArray(dataArray) ? dataArray : []);

      setPagination({
        page: raw.page ?? page,
        limit: raw.limit ?? 10,
        total: raw.total ?? (Array.isArray(dataArray) ? dataArray.length : 0),
      });
    } catch (err) {
      console.error("fetch products error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchProducts = useCallback(
    async (q) => {
      const trimmed = (q || "").trim();
      if (!trimmed) return getProducts(1, "");

      try {
        const res = await axiosClient.get(
          `/products?page=1&limit=50&search=${encodeURIComponent(trimmed)}`
        );
        const raw = res.data;
        const arr =
          raw.data ??
          raw.products ??
          (Array.isArray(raw) ? raw : raw.items ?? []);
        if (Array.isArray(arr) && arr.length > 0) {
          const filtered = arr.filter((p) =>
            (p.name || "").toLowerCase().startsWith(trimmed.toLowerCase())
          );
          setProducts(filtered);
          setPagination({ page: 1, limit: 50, total: filtered.length });
          return;
        }
      } catch (err) {
        console.warn("server search failed, falling back to client filter");
      }

      try {
        const fallback = await axiosClient.get(`/products?page=1&limit=200`);
        const raw2 = fallback.data;
        const arr2 =
          raw2.data ??
          raw2.products ??
          (Array.isArray(raw2) ? raw2 : raw2.items ?? []);
        const filtered2 = (Array.isArray(arr2) ? arr2 : []).filter((p) =>
          (p.name || "").toLowerCase().startsWith(trimmed.toLowerCase())
        );
        setProducts(filtered2);
        setPagination({ page: 1, limit: 200, total: filtered2.length });
      } catch (err) {
        console.error("fallback fetch error:", err);
      }
    },
    [getProducts]
  );

  const createProduct = async (payload) => {
    try {
      const res = await axiosClient.post("/products", payload);
      await getProducts(pagination.page);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const updateProduct = async (id, payload) => {
    const res = await axiosClient.put(`/products/${id}`, payload);
    await getProducts(pagination.page);
    return res.data;
  };

  const deleteProduct = async (id) => {
    const res = await axiosClient.delete(`/products/${id}`);
    await getProducts(pagination.page);
    return res.data;
  };

  return (
    <productContext.Provider
      value={{
        products,
        pagination,
        loading,
        getProducts,
        createProduct,
        updateProduct,
        deleteProduct,
        searchProducts,
      }}
    >
      {children}
    </productContext.Provider>
  );
}

export default ProductProvider;
