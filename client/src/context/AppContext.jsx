import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// API Services
import {
  loginUser,
  registerUser,
  checkUserAuth,
  logoutUser,
} from "../services/authServices.js";

import {
  sellerLogin,
  checkSellerAuth,
  sellerLogout,
} from "../services/sellerService";

import { getProducts } from "../services/productService";

import { updateCart as updateCartAPI } from "../services/cartService";

export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  // Configuration
  const currency = import.meta.env.VITE_CURRENCY;

  // User states
  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);

  // Product states
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Cart states
  const [cartItems, setCartItems] = useState({});

  // Search states
  const [searchQuery, setSearchQuery] = useState("");

  // Authentication loading
  const [authLoading, setAuthLoading] = useState(true);

  // ==================================
  // FETCH PRODUCTS
  // ==================================

  const fetchProducts = useCallback(async () => {
    try {
      setProductsLoading(true);

      const result = await getProducts();

      if (result.success) {
        setProducts(result.products || []);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Fetch Products Error:", error);
      toast.error("Unable to fetch products");
    } finally {
      setProductsLoading(false);
    }
  }, []);

  // ==================================
  // USER AUTHENTICATION
  // ==================================

  const checkAuth = useCallback(async () => {
   try {
     const result = await checkUserAuth();

     if (result.success) {
       setUser(result.user);
     } else {
       setUser(null);
     }

     return result;
   } catch (error) {
     setUser(null);
     return { success: false };
   }
  }, []);

  // USER LOGIN
  const login = async (userData) => {
    try {
      const result = await loginUser(userData);

      if (result.success) {
        setUser(result.user);
        setShowUserLogin(false);

        toast.success("Login successful");

        return result;
      }

      toast.error(result.message || "Login failed");
      return result;
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      throw error;
    }
  };

  // USER REGISTER
 const register = async (userData) => {
   try {
     const result = await registerUser(userData);

     if (result.success) {
       setUser(result.user);
       setShowUserLogin(false);

       toast.success("Registration successful");
     } else {
       toast.error(result.message || "Registration failed");
     }

     return result;
   } catch (error) {
     toast.error(error.response?.data?.message || "Registration failed");

     throw error;
   }
 };

  // USER LOGOUT
 const logout = async () => {
   try {
     const result = await logoutUser();

     if (result.success) {
       setUser(null);
       setCartItems({});

       toast.success("Logout successful");
       navigate("/");
     } else {
       toast.error(result.message || "Logout failed");
     }

     return result;
   } catch (error) {
     toast.error("Logout failed");
   }
 };

  // ==================================
  // SELLER AUTHENTICATION
  // ==================================

  const checkSeller = useCallback(async () => {
    try {
      const result = await checkSellerAuth();

      setIsSeller(Boolean(result.success));
    } catch (error) {
      setIsSeller(false);
    }
  }, []);

  // SELLER LOGIN
  const sellerLoginHandler = async (sellerData) => {
    try {
      const result = await sellerLogin(sellerData);

      if (result.success) {
        setIsSeller(true);

        toast.success("Seller login successful");

        return result;
      }

      toast.error(result.message || "Seller login failed");
      return result;
    } catch (error) {
      toast.error(error.response?.data?.message || "Seller login failed");
      throw error;
    }
  };

  // SELLER LOGOUT
  const sellerLogoutHandler = async () => {
    try {
      await sellerLogout();

      setIsSeller(false);

      toast.success("Seller logout successful");
      navigate("/");
    } catch (error) {
      toast.error("Seller logout failed");
    }
  };

  // ==================================
  // CART MANAGEMENT
  // ==================================

  // Synchronize cart with backend
  const syncCart = async (cartData) => {
    if (!user) return;

    try {
      await updateCartAPI({
        cartItems: cartData,
      });
    } catch (error) {
      console.error("Cart Sync Error:", error);
      toast.error("Unable to update cart on server");
    }
  };

  // ADD TO CART
  const addToCart = async (itemId) => {
    const cartData = { ...cartItems };

    cartData[itemId] = (cartData[itemId] || 0) + 1;

    setCartItems(cartData);

    await syncCart(cartData);

    toast.success("Added to Cart");
  };

  // UPDATE CART QUANTITY
  const updateCartItem = async (itemId, quantity) => {
    const cartData = { ...cartItems };

    if (quantity <= 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }

    setCartItems(cartData);

    await syncCart(cartData);

    toast.success("Cart Updated");
  };

  // REMOVE FROM CART
  const removeFromCart = async (itemId) => {
    const cartData = { ...cartItems };

    if (cartData[itemId]) {
      cartData[itemId] -= 1;

      if (cartData[itemId] <= 0) {
        delete cartData[itemId];
      }
    }

    setCartItems(cartData);

    await syncCart(cartData);

    toast.success("Removed From Cart");
  };

  // CART COUNT
  const getCartCount = () => {
    return Object.values(cartItems).reduce(
      (total, quantity) => total + quantity,
      0,
    );
  };

  // CART TOTAL AMOUNT
  const getCartAmount = () => {
    let totalAmount = 0;

    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);

      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }

    return Math.floor(totalAmount * 100) / 100;
  };

  // ==================================
  // INITIAL DATA LOADING
  // ==================================

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await Promise.all([fetchProducts(), checkAuth(), checkSeller()]);
      } finally {
        setAuthLoading(false);
      }
    };

    initializeApp();
  }, [fetchProducts, checkAuth, checkSeller]);

  // ==================================
  // CONTEXT VALUE
  // ==================================

  const value = {
    // User
    user,
    setUser,
    login,
    register,
    logout,
    checkAuth,
    showUserLogin,
    setShowUserLogin,

    // Seller
    isSeller,
    setIsSeller,
    sellerLogin: sellerLoginHandler,
    sellerLogout: sellerLogoutHandler,

    // Products
    products,
    setProducts,
    fetchProducts,
    productsLoading,

    // Cart
    cartItems,
    setCartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    getCartCount,
    getCartAmount,

    // Search
    searchQuery,
    setSearchQuery,

    // Other
    currency,
    navigate,
    authLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// CUSTOM HOOK
export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppContextProvider");
  }

  return context;
};
