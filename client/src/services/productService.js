import api from "./api";

// Add product with multiple images
export const addProduct = async (productData) => {
  const { data } = await api.post("/product/add", productData);
  return data;
};

// Get all products
export const getProducts = async () => {
  const { data } = await api.get("/product/list");
  return data;
};

// Get product by ID
export const getProductById = async (id) => {
  const { data } = await api.get("/product/id", {
    params: { id },
  });

  return data;
};

// Change product stock
export const changeStock = async (stockData) => {
  const { data } = await api.post("/product/stock", stockData);
  return data;
};
