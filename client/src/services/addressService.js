import api from "./api";

// Add address
export const addAddress = async (addressData) => {
  const { data } = await api.post("/address/add", addressData);
  return data;
};

// Get user addresses
export const getAddresses = async () => {
  const { data } = await api.get("/address/get");
  return data;
};
