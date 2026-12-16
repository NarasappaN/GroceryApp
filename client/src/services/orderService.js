import api from "./api";

// Place Cash On Delivery order
export const placeOrderCOD = async (orderData) => {
  const { data } = await api.post("/order/cod", orderData);
  return data;
};

// Get logged-in user's orders
export const getUserOrders = async () => {
  const { data } = await api.get("/order/user");
  return data;
};

// Get all orders for seller
export const getSellerOrders = async () => {
  const { data } = await api.get("/order/seller");
  return data;
};
