import { useState } from "react";
import axios from "axios";
import { AuthContext } from "./auth";

export const AuthProvider = ({ children }) => {
  const apiUrl =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_PORT ||
    "https://ecommerce-backend-77hx.onrender.com/api/v1";

  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  const signup = async (data) => {
    setLoading(true);
    try {
      const res = await axios.post(apiUrl + "/auth/signup", data, {
        headers: { "Content-Type": "application/json" },
        timeout: 15000,
      });
      const authData = res.data?.data;
      if (!authData?.user) {
        throw new Error("The signup response was incomplete. Please try again.");
      }
      const safeUser = { ...authData.user };
      delete safeUser.password;
      return { success: true, user: safeUser };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Signup is taking too long. Please try again"
          : error?.message || "Signup Failed.");
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await axios.post(apiUrl + "/auth/login", credentials, {
        headers: { "Content-Type": "application/json" },
        timeout: 15000,
      });
      const authData = res.data?.data;
      if (!authData?.token || !authData?.user) {
        throw new Error("The login response was incomplete. Please try again.");
      }
      const safeUser = { ...authData.user };
      delete safeUser.password;
      setToken(authData.token);
      setUser(safeUser);
      localStorage.setItem("token", authData.token);
      localStorage.setItem("user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Login is taking too long. Please try again"
          : error?.message || "Login failed.");
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const getProfile = async () => {
    if (!token) return { success: false, message: "Please log in first." };
    try {
      const res = await axios.get(apiUrl + "/users/profile", {
        headers: { Authorization: "Bearer " + token },
        timeout: 15000,
      });
      const profileUser = res.data?.data?.user;
      if (!profileUser) {
        throw new Error("The profile response was incomplete.");
      }
      const safeUser = { ...profileUser };
      delete safeUser.password;
      setUser(safeUser);
      localStorage.setItem("user", JSON.stringify(safeUser));
      return { success: true, user: safeUser, fullname: res.data?.data?.fullname };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to load profile.";
      return { success: false, message };
    }
  };

  const updateProfile = async (fields) => {
    if (!token) return { success: false, message: "Please log in first." };
    try {
      const res = await axios.patch(apiUrl + "/users/profile", fields, {
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      });
      const updatedUser = res.data?.data?.user;
      if (updatedUser) {
        const safeUser = { ...updatedUser };
        delete safeUser.password;
        setUser(safeUser);
        localStorage.setItem("user", JSON.stringify(safeUser));
      }
      return { success: true, user: updatedUser };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to update profile.";
      return { success: false, message };
    }
  };

  const updateProfileImage = async (file) => {
    if (!token) return { success: false, message: "Please log in first." };
    try {
      const formData = new FormData();
      formData.append("profile_image", file);
      const res = await axios.patch(
        apiUrl + "/users/update-profile-picture",
        formData,
        {
          headers: { Authorization: "Bearer " + token },
          timeout: 30000,
        },
      );
      const updatedUser = res.data?.data?.user;
      if (!updatedUser) {
        throw new Error("The profile image response was incomplete.");
      }
      const safeUser = { ...updatedUser };
      delete safeUser.password;
      setUser(safeUser);
      localStorage.setItem("user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Image upload is taking too long. Please try again"
          : error?.message || "Unable to upload profile image.");
      return { success: false, message };
    }
  };

  const createProduct = async ({ title, description, price, image }) => {
    if (!token) return { success: false, message: "Please log in first." };

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("product_image", image);

      const res = await axios.post(`${apiUrl}/products/createproduct`, formData, {
        headers: { Authorization: "Bearer " + token },
        timeout: 30000,
      });
      const product = res.data?.data?.product;
      if (!product) {
        throw new Error("The product response was incomplete.");
      }
      return { success: true, product };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Product creation is taking too long. Please try again."
          : error?.message || "Unable to create product.");
      return { success: false, message };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const values = {
    loading,
    token,
    user,
    apiUrl,
    signup,
    login,
    getProfile,
    updateProfile,
    updateProfileImage,
    createProduct,
    logout,
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};
