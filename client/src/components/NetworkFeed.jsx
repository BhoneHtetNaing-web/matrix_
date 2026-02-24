// client/NetworkFeed.jsx
import { useEffect, useState } from "react";

const fakeUsers = ["Cipher","Ghost","Trinity","Switch","NeoX","RootKiller","ByteLord"];
const actions = ["breached a firewall","traced an IP","failed a hack attempt","extracted encrypted data","detected Agent presence"];

export default function NetworkFeed() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const user = fakeUsers[Math.floor(Math.random() * fakeUsers.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      setLogs(prev => [...prev.slice(-8), `[${user}] ${action}`]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: "fixed", right: 20, top: 20 }}>
      {logs.map((log,i) => <p key={i}>{log}</p>)}
    </div>
  );
}