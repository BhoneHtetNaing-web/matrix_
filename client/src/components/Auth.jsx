import { useState } from "react";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  
  const handleSubmit = async () => {
    const url = mode === "login" ? "/login" : "/register";
    try {
      const res = await fetch(`http://localhost:5000${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        onLogin(data.username, data.chapter);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Server error", err);
    }
  };

  return (
    <div className="auth-screen">
      <h2>{mode === "login" ? "Login" : "Register"}</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      {error && <p style={{color:"red"}}>{error}</p>}
      <button onClick={handleSubmit}>{mode === "login" ? "Login" : "Register"}</button>
      <p onClick={() => setMode(mode === "login" ? "register" : "login")} style={{cursor:"pointer"}}>
        {mode === "login" ? "Create account" : "Already have an account?"}
      </p>
    </div>
  );
}