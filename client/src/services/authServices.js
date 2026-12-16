import api from "./api";

// Register user
export const registerUser = async (userData) => {
  const { data } = await api.post("/user/register", userData);
  return data;
};

// Login user
export const loginUser = async (userData) => {
  const { data } = await api.post("/user/login", userData);
  return data;
};

// Check user authentication
export const checkUserAuth = async () => {
  const { data } = await api.get("/user/is-auth");
  return data;
};

// Logout user
export const logoutUser = async () => {
  const { data } = await api.get("/user/logout");
  return data;
};
