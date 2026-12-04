import React, { useEffect, useRef, useState } from "react";
import { askSpideyBot } from "../utils/spideyKnowledge";
import { playClickSound, playThwipSound } from "../utils/soundFx";

const QUICK_PROMPTS = [
  "What did Manish automate at NerdyLabs?",
  "Tell me about his projects",
  "What are Manish's skills & education?",
  "Can I download his resume PDF?",
];

export default function SpideyBot({
  symbiote = false,
  soundEnabled = false,
  onOpenResume,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceReply, setVoiceReply] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hey! I'm Spidey-Bot. Ask me anything about Manish's NerdyLabs automation, AI Voice QA, projects, skills, education, or résumé PDF!",
      includeResume: false,
    },
  ]);

  const listEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const transcriptBufferRef = useRef("");
  const silenceTimerRef = useRef(null);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking, open]);

  useEffect(() => {
    return () => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onend = null;
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount.
        }
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakReply = (text) => {
    if (!voiceReply || typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.04;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore synthesis errors in restricted environments.
    }
  };

  const sendQuestion = async (rawText) => {
    const q = rawText.trim();
    if (!q || thinking) return;

    playClickSound(soundEnabled);
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setThinking(true);

    try {
      const reply = await askSpideyBot(q);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: reply.text,
          includeResume: Boolean(reply.includeResume),
        },
      ]);
      speakReply(reply.text);
    } finally {
      setThinking(false);
    }
  };

  const finalizeVoiceInput = () => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors.
      }
      recognitionRef.current = null;
    }
    setListening(false);
    const spoken = transcriptBufferRef.current.trim();
    transcriptBufferRef.current = "";
    if (spoken) {
      sendQuestion(spoken);
    }
  };

  const toggleListening = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Voice mic isn't supported in this browser — type your question below or click a quick prompt!",
          includeResume: false,
        },
      ]);
      return;
    }

    if (listening && recognitionRef.current) {
      finalizeVoiceInput();
      return;
    }

    playThwipSound(soundEnabled);
    transcriptBufferRef.current = "";
    const recognition = new SpeechRec();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onerror = () => {
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      setListening(false);
    };
    recognition.onend = () => {
      const spoken = transcriptBufferRef.current.trim();
      transcriptBufferRef.current = "";
      setListening(false);
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      if (spoken) {
        sendQuestion(spoken);
      }
    };
    recognition.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript + " ";
      }
      const liveText = combined.trim();
      transcriptBufferRef.current = liveText;
      setInput(liveText);

      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(() => {
        finalizeVoiceInput();
      }, 1800);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const toggleOpen = () => {
    playThwipSound(soundEnabled);
    setOpen((prev) => {
      if (prev && typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      return !prev;
    });
  };

  const panelBg = symbiote
    ? "bg-[#111111] border-[#2B2B2B] text-slate-100"
    : "bg-white border-gray-200 text-slate-900";
  const botBubble = symbiote
    ? "bg-[#1B1B1B] border-[#2E2E2E] text-slate-200"
    : "bg-[#FAF9F7] border-gray-200 text-slate-700";

  return (
    <div className="spidey-bot-root fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Talk to Spidey-Bot"
          className={`flex h-[470px] w-[calc(100vw-2.5rem)] max-w-[375px] flex-col overflow-hidden rounded-2xl border shadow-2xl ${panelBg}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-red-600/30 bg-[#0A0A0A] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/spidey_bot.jpg"
                alt="Spidey-Bot"
                className="h-9 w-9 rounded-full border border-[#DC2626] bg-white object-cover"
              />
              <div>
                <div className="text-xs font-black italic uppercase tracking-wider">
                  <span className="text-[#FB2629]">SPIDEY</span>-BOT AI
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Voice &amp; Portfolio Assistant</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const next = !voiceReply;
                  setVoiceReply(next);
                  if (!next && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                  }
                }}
                title={voiceReply ? "Mute voice reply" : "Enable voice reply"}
                className={`rounded-lg border px-2 py-1 text-[10px] font-bold uppercase transition ${
                  voiceReply
                    ? "border-red-500/50 bg-red-600/20 text-red-300"
                    : "border-neutral-700 bg-neutral-800 text-gray-400"
                }`}
              >
                {voiceReply ? "Voice On" : "Muted"}
              </button>
              <button
                type="button"
                onClick={toggleOpen}
                aria-label="Close Spidey-Bot"
                className="rounded-lg border border-neutral-700 px-2 py-1 text-xs font-bold text-gray-300 transition hover:border-red-500 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="spidey-scroll flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#B91C1C] text-white shadow-sm"
                      : `border ${botBubble}`
                  }`}
                >
                  <p>{m.text}</p>
                  {m.includeResume && (
                    <div className="mt-2.5 flex flex-wrap gap-2 border-t border-red-500/20 pt-2">
                      <a
                        href="/Manish_Kumar_S_Resume.pdf"
                        download="Manish_Kumar_S_Resume.pdf"
                        onClick={() => playClickSound(soundEnabled)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#B91C1C] px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#991B1B]"
                      >
                        ↓ Download PDF
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(soundEnabled);
                          onOpenResume?.();
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider transition ${
                          symbiote
                            ? "border-neutral-600 text-gray-200 hover:border-[#FB2629]"
                            : "border-gray-300 text-gray-800 hover:border-[#B91C1C]"
                        }`}
                      >
                        Preview
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[11px] font-medium transition ${
                      symbiote
                        ? "border-[#2E2E2E] bg-[#171717] text-gray-200 hover:border-[#FB2629] hover:bg-[#1F1F1F]"
                        : "border-gray-200 bg-white text-slate-700 shadow-sm hover:border-red-300 hover:bg-red-50/40"
                    }`}
                  >
                    <span>{q}</span>
                    <span className="shrink-0 text-sm font-bold text-[#EF4444]">
                      →
                    </span>
                  </button>
                ))}
              </div>
            )}
            {thinking && (
              <div className="flex justify-start">
                <div className={`rounded-2xl border px-3.5 py-2 ${botBubble}`}>
                  <span className="animate-pulse font-semibold">
                    Spidey-Bot is thinking...
                  </span>
                </div>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className={`flex items-center gap-2 border-t p-2.5 ${
              symbiote ? "border-[#262626]" : "border-gray-200"
            }`}
          >
            <button
              type="button"
              onClick={toggleListening}
              title={listening ? "Stop listening" : "Speak your question"}
              aria-label="Voice input"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
                listening
                  ? "animate-pulse border-[#FB2629] bg-[#B91C1C] text-white"
                  : symbiote
                    ? "border-[#2E2E2E] bg-[#1A1A1A] text-gray-300 hover:border-[#FB2629]"
                    : "border-gray-200 bg-gray-50 text-gray-700 hover:border-[#B91C1C] hover:text-[#B91C1C]"
              }`}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 10v2a7 7 0 01-14 0v-2M12 19v4m-4 0h8"
                />
              </svg>
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? "Listening..." : "Ask about Manish Kumar"}
              className={`min-w-0 flex-1 rounded-xl border px-3 py-2 text-xs focus:outline-none ${
                symbiote
                  ? "border-[#2E2E2E] bg-[#181818] text-white placeholder:text-gray-500 focus:border-[#FB2629]"
                  : "border-gray-200 bg-[#FAF9F7] text-gray-900 placeholder:text-gray-400 focus:border-[#B91C1C]"
              }`}
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="rounded-xl bg-[#B91C1C] px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#991B1B] disabled:opacity-50"
            >
              Ask
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button with Spidey-Bot Icon */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Talk to Spidey-Bot"
        className="group flex items-center gap-2.5 rounded-full border-2 border-[#DC2626] bg-[#0A0A0A] p-1 pr-3.5 text-white shadow-[0_10px_30px_rgba(220,38,38,0.35)] transition-all hover:-translate-y-0.5 hover:border-[#FB2629] hover:shadow-[0_14px_34px_rgba(251,38,41,0.45)]"
      >
        <img
          src="/images/spidey_bot.jpg"
          alt="Spidey-Bot Logo"
          className="h-11 w-11 rounded-full bg-white object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="hidden sm:inline text-[11px] font-black italic uppercase tracking-wider">
          Talk to <span className="text-[#FB2629]">Spidey-Bot</span>
        </span>
      </button>
    </div>
  );
}
