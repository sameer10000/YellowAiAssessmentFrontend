import React, { useState } from "react";
import api from "./api";
import { useAuth } from "./AuthContext";

export default function Me() {
  const { accessToken, setAccessToken } = useAuth();
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");

  const fetchMe = async () => {
    try {
      const res = await api.get("/auth/me", {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      setUser(res.data);
      setMsg("User fetched");
    } catch (err) {
      setMsg(err.response?.data?.error || "Error fetching user");
    }
  };

  return (
    <div>
      <h2>Me</h2>
      <button onClick={fetchMe}>Get User Info</button>
      {user && <div>Email: {user.email}, ID: {user.id}</div>}
      <p>{msg}</p>
    </div>
  );
}
