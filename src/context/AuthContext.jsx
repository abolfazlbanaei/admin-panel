// If you want to specify the user's role, use this commented code
// import { createContext, useState, useEffect } from "react";

// export const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem("user");
//       if (saved) {
//         const parsed = JSON.parse(saved);
//         setUser(parsed);
//       }
//     } catch (error) {
//       console.warn("User data in localStorage is invalid", error);
//       localStorage.removeItem("user");
//     }
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
//   );
// }
///////////////////////////////////////////////////////////////////////

import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.error("خطا در خواندن اطلاعات از localStorage:", err);
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      setUser(null);
      setToken(null);
    }
  }, []);

  const login = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);

    try {
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", tokenData);
    } catch (err) {
      console.error("خطا در ذخیره‌سازی اطلاعات در localStorage:", err);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
