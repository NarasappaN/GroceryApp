import api from "./api";

// Update cart
export const updateCart = async (cartData) => {
  const { data } = await api.post("/cart/update", cartData);
  return data;
};
