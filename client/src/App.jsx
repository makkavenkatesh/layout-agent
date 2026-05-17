import { useState } from "react";
import axios from "axios";

export default function App() {
  const [message, setMessage] = useState("");
  const [layout, setLayout] = useState({
    rootNodes: ["artboard"],
    nodes: {
      artboard: {
        id: "artboard",
        type: "artboard",
        width: 1080,
        height: 1080,
        children: ["headline"],
      },
      headline: {
        id: "headline",
        type: "text",
        name: "Headline",
        x: 200,
        y: 100,
        width: 600,
        height: 100,
        data: { content: "Luxury Comfort" },
        style: { fontSize: 40, color: "#111" },
      },
    },
  });

  const sendMessage = async () => {
    try {
      const res = await axios.post("http://localhost:3001/api/chat", {
        message,
        layout,
      });

      setLayout(res.data.layout);
      setMessage("");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Layout Agent</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type command..."
      />

      <button onClick={sendMessage}>Send</button>

      <pre style={{ marginTop: 20 }}>
        {JSON.stringify(layout, null, 2)}
      </pre>
    </div>
  );
}