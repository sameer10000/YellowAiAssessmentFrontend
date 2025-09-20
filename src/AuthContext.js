import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);

  const value = { accessToken, setAccessToken };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
