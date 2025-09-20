import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import LandingPage from "./pages/LandingPage";
import AgentPage from "./pages/AgentPage";
import AgentChatPage from "./pages/AgentChatPage";

function ProtectedRoute({ children }) {
  const { accessToken } = useAuth();

  // Show nothing or a loader while checking auth
  if (accessToken === undefined) return null;

  return accessToken ? children : <Navigate to="/" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/agents"
            element={
              <ProtectedRoute>
                <AgentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agents/:agentId/chat"
            element={
              <ProtectedRoute>
                <AgentChatPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
