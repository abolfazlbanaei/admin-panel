import { createContext, useState } from "react";
import axiosClient from "../api/axiosClient";

export const productContext = createContext();

function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const getProducts = async (page = 1) => {
    const res = await axiosClient.get(`/products?page=${page}&limit=10`);
    setProducts(res.data);
    setPagination({
      page: res.data.page,
      limit: res.data.limit,
      total: res.data.total,
    });
  };

  const createProduct = async (newData) => {
    const res = await axiosClient.post("/products", newData);
    getProducts();
    return res.data;
  };

  const updateProduct = async (id, data) => {
    const res = await axiosClient.put(`/products/${id}`, data);
    getProducts();
    return res.data;
  };

  const deleteProduct = async (id) => {
    const res = await axiosClient.delete(`/products/${id}`);
    getProducts();
    return res.data;
  };

  return (
    <productContext.Provider
      value={{
        products,
        pagination,
        getProducts,
        createProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </productContext.Provider>
  );
}

export default ProductProvider;
