import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    setError("");
    onLogin(username); // pass entered username
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>FogOptiNet</h1>
        <p>Sign in to access dashboard</p>

        {error && <div className="login-error">{error}</div>}

        <input
          type="text"
          placeholder="User ID"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>Sign In</button>

      </div>
    </div>
  );
}