import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Predict from "./pages/Predict";
import Analytics from "./pages/Analytics";
import Nodes from "./pages/Nodes";
import About from "./pages/About";
import Toast from "./components/Toast";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [toasts, setToasts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [notifications, setNotifications] = useState([
    { id: 1, type: "warn",  text: "Fog Node 1 CPU above 75%", time: "2 min ago" },
    { id: 2, type: "info",  text: "New prediction completed successfully", time: "5 min ago" },
    { id: 3, type: "error", text: "Cloud node response latency spike", time: "12 min ago" },
  ]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.body.className = next === "light" ? "light" : "";
  };

  const addToast = (msg, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  const clearNotifications = () => setNotifications([]);

  if (!isLoggedIn) {
  return (
    <>
      <Login
        onLogin={(username) => {
          setCurrentUser(username);
          setIsLoggedIn(true);
          addToast(`Welcome ${username}!`, "success");
        }}
      />
      <Toast toasts={toasts} />
    </>
  );
}

  return (
    <Router>
      <div className="app-layout">
        <Sidebar onLogout={() => { setIsLoggedIn(false); addToast("Logged out.", "info"); }} onThemeToggle={toggleTheme} theme={theme} />
        <div className="content">
          <Topbar notifications={notifications} onClearNotifications={clearNotifications} />
          <div className="page-body">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/predict" element={<Predict addToast={addToast} addNotification={(n) => setNotifications(prev => [n, ...prev])} />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/nodes" element={<Nodes addNotification={(n) => setNotifications(prev => [n, ...prev])} />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} />
    </Router>
  );
}
