
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bot,
  BrainCircuit,
  Menu,
  Mic,
  Send,
  Settings,
  Volume2,
  VolumeX,
  Wifi,
  X,
  Trash2
} from "lucide-react";
import "./App.css";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello. I am Namutosi Joy Metrine. Your AI assistant is ready. How may I help you today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const question = input.trim();

    if (!question || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: question }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_AI_SERVER_URL || ""}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messages: updatedMessages
          })
        }
      );

      if (!response.ok) {
        throw new Error("AI server connection failed.");
      }

      const data = await response.json();

      const answer =
        data.reply ||
        data.message ||
        "I received your message, but no response was returned.";

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: answer }
      ]);

      if (soundEnabled) speak(answer);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "I cannot reach my AI server right now. Please check the server connection and try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    const femaleVoice = voices.find((voice) =>
      /female|samantha|zira|google.*english/i.test(voice.name)
    );

    if (femaleVoice) utterance.voice = femaleVoice;

    utterance.rate = 0.95;
    utterance.pitch = 1.08;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function startListening() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition is not supported by this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event: any) => {
      setInput(event.results[0][0].transcript);
    };

    recognition.onerror = () => setListening(false);

    recognition.start();
  }

  function clearChat() {
    window.speechSynthesis?.cancel();
    setMessages([
      {
        role: "assistant",
        content: "Conversation cleared. I am ready for a new task."
      }
    ]);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          className="icon-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit />
          </div>
          <div>
            <h1>NAMUTOSI</h1>
            <span>JOY METRINE AI</span>
          </div>
        </div>

        <div className="connection">
          <span className="online-dot" />
          <span>ONLINE</span>
        </div>
      </header>

      {menuOpen && (
        <aside className="side-menu">
          <div className="menu-heading">SYSTEM MENU</div>

          <button onClick={clearChat}>
            <Trash2 size={18} /> Clear conversation
          </button>

          <div className="menu-info">
            <Activity size={18} />
            <span>System interface active</span>
          </div>

          <div className="menu-info">
            <Wifi size={18} />
            <span>AI connection available when configured</span>
          </div>

          <button onClick={() => setMenuOpen(false)}>
            <X size={18} /> Close menu
          </button>
        </aside>
      )}

      <main className="main-content">
        <section className="welcome-panel">
          <div className="orb">
            <div className="orb-inner">
              <Bot size={54} />
            </div>
          </div>

          <div className="system-label">
            <span className="online-dot" />
            PERSONAL AI SYSTEM
          </div>

          <h2>
            Hello, I am <span>NAMUTOSI</span>
          </h2>

          <p>
            Your intelligent personal assistant. Ready to think,
            communicate and help you accomplish tasks.
          </p>

          <div className="status-cards">
            <div className="status-card">
              <BrainCircuit />
              <span>AI CORE</span>
              <strong>READY</strong>
            </div>

            <div className="status-card">
              <Activity />
              <span>STATUS</span>
              <strong>ACTIVE</strong>
            </div>

            <div className="status-card">
              <Wifi />
              <span>NETWORK</span>
              <strong>STANDBY</strong>
            </div>
          </div>
        </section>

        <section className="chat-panel">
          <div className="chat-heading">
            <div>
              <h3>AI CONVERSATION</h3>
              <span>SECURE ASSISTANT INTERFACE</span>
            </div>

            <button
              className="icon-button"
              onClick={clearChat}
              aria-label="Clear chat"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="messages">
            {messages.map((message, index) => (
              <div
                className={`message ${message.role}`}
                key={index}
              >
                <div className="message-avatar">
                  {message.role === "assistant" ? (
                    <Bot size={19} />
                  ) : (
                    "U"
                  )}
                </div>

                <div className="message-content">
                  <span className="message-name">
                    {message.role === "assistant"
                      ? "NAMUTOSI"
                      : "YOU"}
                  </span>
                  <p>{message.content}</p>

                  {message.role === "assistant" && (
                    <button
                      className="speak-button"
                      onClick={() => speak(message.content)}
                    >
                      <Volume2 size={15} /> Listen
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="typing">
                NAMUTOSI IS THINKING...
                <span className="typing-dots"> • • •</span>
              </div>
            )}

            <div ref={messagesEnd} />
          </div>

          <form
            className="input-area"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <button
              type="button"
              className={`icon-button mic-button ${listening ? "active" : ""}`}
              onClick={startListening}
              aria-label="Speak"
            >
              <Mic />
            </button>

            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Message Namutosi..."
              disabled={loading}
            />

            <button
              type="submit"
              className="send-button"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send />
            </button>
          </form>

          <div className="chat-footer">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="sound-control"
            >
              {soundEnabled ? (
                <Volume2 size={14} />
              ) : (
                <VolumeX size={14} />
              )}
              {soundEnabled ? "VOICE ON" : "VOICE OFF"}
            </button>

            <span>POWERED BY AI</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        NAMUTOSI JOY METRINE © 2026 · PERSONAL AI SYSTEM
      </footer>
    </div>
  );
}
