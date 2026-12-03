"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I’m your AI assistant. How can I help?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const nextMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await response.json();
      setMessages([...nextMessages, { role: "assistant", content: data.message ?? "I could not answer that." }]);
    } catch {
      setMessages([...nextMessages, { role: "assistant", content: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <section className="showcase" aria-label="Chatbot product preview">
        <img src="/ui-chatbot-mockup.png" alt="AI assistant chatbot interface shown on a laptop" className="showcase-image" />
        <div className="showcase-copy">
          <p className="eyebrow">SMARTER CONVERSATIONS</p>
          <h2>Helpful answers, right when your customers need them.</h2>
          <p>Explore the preview, then try the live assistant below.</p>
        </div>
      </section>
      <section className="chat-card">
        <header><div className="status-dot" /><div><p className="eyebrow">AI ASSISTANT</p><h1>How can we help?</h1></div></header>
        <div className="messages" aria-live="polite">
          {messages.map((message, index) => <div className={"message " + message.role} key={message.role + "-" + index}>{message.content}</div>)}
          {loading && <div className="message assistant">Thinking…</div>}
        </div>
        <form onSubmit={sendMessage} className="composer">
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask anything…" aria-label="Message" />
          <button disabled={loading || !input.trim()} aria-label="Send message">Send</button>
        </form>
      </section>
    </main>
  );
}
