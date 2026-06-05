import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Msg { role: "user" | "assistant"; content: string }

const SEED: Msg[] = [
  {
    role: "assistant",
    content:
      "Hi! I'm your **AgriSense AI Assistant** — ask me anything about crops, soil, irrigation, fertilizers or pests.",
  },
];

const SUGGESTIONS = [
  "Best crop for sandy loam soil with low rainfall?",
  "How often should I irrigate rice in summer?",
  "Organic ways to deal with aphids on cotton?",
];

export function AIChatbot() {
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const send = async (textOverride?: string, e?: React.FormEvent) => {
    e?.preventDefault();
    const text = (textOverride ?? input).trim();
    if (!text || streaming) return;

    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setStreaming(true);

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!resp.ok || !resp.body) {
        const errBody = await resp.json().catch(() => ({}));
        const errMsg =
          resp.status === 429
            ? "Rate limit hit — try again in a moment."
            : resp.status === 402
              ? "AI credits exhausted. Top up in workspace settings."
              : errBody.error || "Something went wrong.";
        setMessages((m) => [...m, { role: "assistant", content: `⚠️ ${errMsg}` }]);
        setStreaming(false);
        return;
      }

const data = await resp.json();

setMessages((m) => [
  ...m,
  {
    role: "assistant",
    content: data.reply || "No response received.",
  },
]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [...m, { role: "assistant", content: "⚠️ Network error. Please retry." }]);
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="glass card-glow flex h-[560px] flex-col overflow-hidden rounded-2xl">
      <div className="flex items-center gap-3 border-b border-border/60 p-4">
        <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl shadow-[var(--shadow-glow)] animate-glow-pulse">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <div className="flex items-center gap-1 text-sm font-bold">
            AgriSense Assistant <Sparkles className="h-3 w-3 text-primary" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Online · Gemini
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`prose prose-sm dark:prose-invert max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed [&_p]:m-0 [&_ul]:my-1 [&_ol]:my-1 ${
                  m.role === "user"
                    ? "gradient-primary !text-primary-foreground [&_*]:!text-primary-foreground"
                    : "border bg-background/70"
                }`}
              >
                {m.content ? (
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                ) : (
                  <span className="inline-flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                        animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </span>
                )}
              </div>
              {m.role === "user" && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <User className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 border-t border-border/60 px-3 pt-3">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-[11px] text-foreground/80 transition-all hover:border-primary hover:bg-primary/10"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={(e) => send(undefined, e)} className="flex items-center gap-2 border-t border-border/60 p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={streaming}
          placeholder={streaming ? "Thinking..." : "Ask about crops, soil, irrigation..."}
          className="h-11 flex-1 rounded-xl border bg-background/60 px-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          className="gradient-primary inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
