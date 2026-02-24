import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStatus] = useState(null);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Server error");
        }
        return res.json();
      })
      .then((data) => {
        setStatus(data.status);
      })
      .catch((err) => {
        console.error("Fetch failed:", err.message);
        setStatus("Server Offline");
      });
  }, []);

  return (
    <div style={{ color: "#0f0", padding: 40, fontFamily: "monospace" }}>
      <h2>DASHBOARD</h2>
      <p>{stats}</p>
    </div>
  );
}
