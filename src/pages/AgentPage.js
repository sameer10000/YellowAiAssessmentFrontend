import React, { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";

export default function AgentPage() {
  const { accessToken } = useAuth();
  const [agents, setAgents] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAgents() {
      try {
        const res = await api.get("/agents", { headers: { Authorization: `Bearer ${accessToken}` } });
        setAgents(res.data);
      } catch (err) {
        setMsg(err.response?.data?.error || "Error fetching agents");
      }
    }
    fetchAgents();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/agents", { name }, { headers: { Authorization: `Bearer ${accessToken}` } });
      setAgents(prev => [...prev, res.data]);
      setName("");
    } catch (err) {
      setMsg(err.response?.data?.error || "Error creating agent");
    }
  };

  const openChat = (agentId) => {
    navigate(`/agents/${agentId}/chat`);
  };
   function handleLogout(){
    navigate('/login');
   }
  return (
    <div className="min-h-screen bg-gray-100 p-8">
             <button
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={handleLogout}
            >
              Logout
            </button>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4">Your Agents</h2>
        <form onSubmit={handleCreate} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Agent Name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button type="submit" className="bg-green-500 text-white px-4 rounded-md hover:bg-green-600 transition">
            Create
          </button>
        </form>

        {msg && <p className="text-red-500">{msg}</p>}

        <ul className="mt-4 space-y-2">
          {agents.map(a => (
            <li
              key={a._id}
              onClick={() => openChat(a._id)}
              className="p-2 border rounded-md hover:bg-gray-50 cursor-pointer"
            >
              {a.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
