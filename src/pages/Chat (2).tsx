import React, { useState } from "react";

export default function Chat({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = useState<{ id: number, text: string, me?: boolean }[]>([]);
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text, me: true }]);
    setText("");
    // In real app: send to server, then server will broadcast to other users
  };

  return (
    <div style={{ maxWidth: 700 }}>
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>Chat (demo)</h2>
      <div style={{ minHeight: 200, background: "rgba(255,255,255,0.06)", padding: 12, borderRadius: 8 }}>
        {messages.map(m => (
          <div key={m.id} style={{ textAlign: m.me ? "right" : "left", margin: 6 }}>
            <div style={{ display: "inline-block", background: m.me ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.04)", padding: 8, borderRadius: 8 }}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
        <input value={text} onChange={e => setText(e.target.value)} style={{ flex: 1, padding: 8, borderRadius: 8 }} />
        <button className="back-btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}