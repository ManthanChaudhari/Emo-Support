"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const placeholders = [
  "What's on your mind today?",
  "You can start anywhere.",
  "Take your time...",
];

export default function AiChat() {
  const router = useRouter();

  // Profile context
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Chat states
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [composerPlaceholder, setComposerPlaceholder] = useState("");
  const chatEndRef = useRef(null);

  const crisisKeywords = ["kill myself", "suicide", "self harm", "end it all", "die"];

  // Fetch profile
  useEffect(() => {
    fetch("/api/user/profile")
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        setProfile(data.profile);
        setLoadingProfile(false);
      })
      .catch((err) => {
        console.error(err);
        router.push("/login");
      });

    // Randomize placeholder
    const randomIndex = Math.floor(Math.random() * placeholders.length);
    setComposerPlaceholder(placeholders[randomIndex]);
  }, [router]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || typing) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setTyping(true);

    // Crisis Safety Check
    const containsCrisis = crisisKeywords.some((word) =>
      userText.toLowerCase().includes(word)
    );

    setTimeout(() => {
      setTyping(false);

      if (containsCrisis) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: "I hear you, and I want you to be safe. Since I'm an AI companion and cannot offer clinical support or crisis intervention, please consider calling or texting 988. There are people who care and want to support you right now.",
          },
        ]);
        return;
      }

      // Reflection-first response builder using profile details
      let response = "";
      const lowerText = userText.toLowerCase();

      if (lowerText.includes("ex") || lowerText.includes("text") || lowerText.includes("reply") || lowerText.includes("distant")) {
        response = `I hear how much weight that text or delay is carrying for you. You mentioned feeling anxious or overthinking when communication feels distant. What is the story you're telling yourself about their delay right now? And what is the actual, objective evidence for that story?`;
      } else if (lowerText.includes("fail") || lowerText.includes("overwhelmed") || lowerText.includes("sad")) {
        response = `It's okay to feel overwhelmed right now. Sometimes our thoughts spin in circles. You noted during setup that you hope to find more peace and become emotionally stronger. If you could take just one deep breath right now, what is one tiny thing you can control in this exact moment?`;
      } else {
        response = `That sounds like a lot to carry. If you step back and look at this thought with gentle curiosity, where do you think this urge or feeling is originating from? What does it need from you right now?`;
      }

      setMessages((prev) => [...prev, { sender: "ai", text: response }]);
    }, 1800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  if (loadingProfile) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[300px]">
        <span className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-transparent min-h-0 flex-grow">
      
      {/* Messages area or Empty State */}
      <div className="flex-grow overflow-y-auto pr-1 space-y-8 mb-6 min-h-0 scrollbar-thin scrollbar-thumb-foreground/5 scroll-smooth">
        {messages.length === 0 ? (
          /* Calming Welcoming Empty State */
          <div className="h-full flex flex-col justify-center items-center py-12 text-center space-y-6 max-w-md mx-auto animate-fade-in">
            <div className="space-y-4">
              <p className="text-base md:text-lg font-medium text-foreground leading-relaxed">
                Hi, I'm glad you're here.
              </p>
              <p className="text-xs md:text-sm text-muted-primary leading-relaxed">
                You don't have to know exactly what to say.
              </p>
              <p className="text-xs md:text-sm text-muted-primary leading-relaxed">
                You can start with a thought, a feeling, or simply tell me how today has been.
              </p>
            </div>
            
            {/* Quick-start prompts to reduce pressure */}
            <div className="pt-4 flex flex-col gap-2 w-full">
              <button
                onClick={() => setInput("I'm feeling a bit overwhelmed and overthinking things today.")}
                className="text-[11px] font-medium text-muted-primary hover:text-foreground bg-secondary-bg/30 hover:bg-secondary-bg/60 border border-foreground/5 rounded-xl py-3 px-4 transition-all text-left"
              >
                "I'm feeling a bit overwhelmed today..."
              </button>
              <button
                onClick={() => setInput("I'm struggling with waiting for a reply right now.")}
                className="text-[11px] font-medium text-muted-primary hover:text-foreground bg-secondary-bg/30 hover:bg-secondary-bg/60 border border-foreground/5 rounded-xl py-3 px-4 transition-all text-left"
              >
                "I'm struggling with waiting for a reply..."
              </button>
            </div>
          </div>
        ) : (
          /* Active Dialogue Bubbles */
          <div className="space-y-8 py-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-5 py-4 text-xs md:text-sm leading-relaxed tracking-wide ${
                    msg.sender === "user"
                      ? "bg-accent/10 border border-accent/20 text-foreground rounded-br-none"
                      : "bg-secondary-bg/40 border border-foreground/5 text-foreground/90 rounded-bl-none shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-secondary-bg/40 border border-foreground/5 rounded-2xl rounded-bl-none px-5 py-4 flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Spacious Message Composer */}
      <form onSubmit={handleSend} className="shrink-0 flex items-end gap-3 bg-secondary-bg/25 border border-foreground/5 rounded-2xl p-3 backdrop-blur-sm relative">
        <textarea
          rows="1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={composerPlaceholder}
          className="flex-1 bg-transparent border-0 text-xs md:text-sm text-foreground placeholder-foreground/20 focus:outline-none focus:ring-0 resize-none min-h-[24px] max-h-[120px] py-1.5 px-2 scrollbar-none"
          style={{ height: "auto" }}
        />
        
        <button
          type="submit"
          disabled={!input.trim() || typing}
          className="bg-accent hover:bg-accent-muted text-white w-8 h-8 rounded-xl disabled:opacity-30 transition-all shrink-0 flex items-center justify-center shadow-md shadow-accent/10"
        >
          <svg className="w-4 h-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
      
    </div>
  );
}
