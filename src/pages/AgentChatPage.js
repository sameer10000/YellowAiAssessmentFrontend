import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";

export default function AgentChatPage() {
  const { agentId } = useParams();
  const { accessToken } = useAuth();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [agentName, setAgentName] = useState("");

  // Load agent info
  useEffect(() => {
    async function fetchAgent() {
      try {
        const res = await api.get("/agents", { headers: { Authorization: `Bearer ${accessToken}` } });
        const agent = res.data.find(a => a._id === agentId);
        if (agent) setAgentName(agent.name);
      } catch (err) {
        console.error(err);
      }
    }
    fetchAgent();
  }, [agentId]);

  // Load chat history
  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await api.get(`/chat/${agentId}`, { headers: { Authorization: `Bearer ${accessToken}` } });
        setMessages(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchHistory();
  }, [agentId]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: "user", message: input }]);
    const userMessage = input;
    setInput("");

    try {
      const res = await api.post(
        `/chat/${agentId}`,
        { message: userMessage },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setMessages(prev => [...prev, { role: "agent", message: res.data.reply }]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const goBack = () => {
    navigate("/agents");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
         <button
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={handleLogout}
            >
              Logout
            </button>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">{agentName} Chat</h2>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              onClick={goBack}
            >
              Back to Agents
            </button>
          </div>
        </div>

        <div className="border rounded-md p-4 h-96 overflow-y-auto mb-4 bg-gray-50">
          {messages.map((m, i) => (
            <div key={i} className={`mb-2 ${m.role === "user" ? "text-right" : "text-left"}`}>
              <span className={`inline-block p-2 rounded-md ${m.role === "user" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}`}>
                {m.message}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="flex-1 p-2 border rounded-md"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
          />
          <button
            className="bg-green-500 text-white px-4 rounded-md"
            onClick={handleSend}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
