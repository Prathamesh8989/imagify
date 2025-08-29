import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [credit, setCredit] = useState(0);

  const backendUrl = import.meta.env.VITE_BACKEND_URL; // e.g. http://localhost:4000
  const navigate = useNavigate();

  // ✅ helper for error handling
  const handleError = (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong";
    toast.error(message);
    console.error("❌ API Error:", error);
  };

  // ✅ load credits + user info
  const loadCreditsData = async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setCredit(data.credits);
        setUser(data.user);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      handleError(error);
    }
  };

  // ✅ generate image function (no userId needed anymore)
  const generateImage = async (prompt) => {
    try {
      if (!token) {
        toast.error("You must be logged in to generate images.");
        setShowLogin(true);
        return null;
      }

      const { data } = await axios.post(
        `${backendUrl}/api/image/generate-image`,
        { prompt }, // ⬅️ no userId
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        await loadCreditsData(); // refresh credits
        return data.resultImage;
      } else {
        toast.error(data.message);
        await loadCreditsData();

        if (data.creditBalance === 0) {
          navigate("/buy");
        }
        return null;
      }
    } catch (error) {
      handleError(error);
      return null;
    }
  };

  // ✅ login helper to persist token
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  // ✅ logout clears everything
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setCredit(0);
    navigate("/login"); // optional redirect
  };

  // ✅ load user + credits whenever token changes
  useEffect(() => {
    if (token) {
      loadCreditsData();
    }
  }, [token]);

  const value = {
    user,
    setUser,
    showLogin,
    setShowLogin,
    backendUrl,
    token,
    setToken: login, // ⬅️ now use login helper
    credit,
    setCredit,
    loadCreditsData,
    logout,
    generateImage,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
