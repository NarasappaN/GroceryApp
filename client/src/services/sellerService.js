import api from "./api";

// Seller login
export const sellerLogin = async (sellerData) => {
  const { data } = await api.post("/seller/login", sellerData);
  return data;
};

// Check seller authentication
export const checkSellerAuth = async () => {
  const { data } = await api.get("/seller/is-auth");
  return data;
};

// Seller logout
export const sellerLogout = async () => {
  const { data } = await api.get("/seller/logout");
  return data;
};
