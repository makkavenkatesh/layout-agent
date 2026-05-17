import { useState } from "react";
import axios from "axios";
import initialLayout from "../data/initialLayout.json";

export default function useLayoutAgent() {
  const [layout, setLayout] = useState(initialLayout);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    const userMsg = { role: "user", content: text };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3001/api/chat", {
        message: text,
        layout,
        history: messages.slice(-6),
      });

      setLayout(res.data.updatedLayout);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.explanation || "Updated layout",
        },
      ]);
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong",
        },
      ]);
    }

    setLoading(false);
  };

  return { layout, messages, sendMessage, loading };
}