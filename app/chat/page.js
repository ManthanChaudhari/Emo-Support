"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import AiChat from "../../components/ai-chat";

export default function ChatPage() {
  const router = useRouter();

  return (
    <div className="h-screen bg-background text-foreground font-sans relative overflow-hidden flex flex-col items-center">
      
      {/* Soft warm glow orbs in the background */}
      <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[40%] rounded-full bg-accent/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[40%] rounded-full bg-accent/3 blur-[120px] pointer-events-none" />

      {/* Main chat viewport container */}
      <div className="max-w-2xl w-full flex-1 flex flex-col min-h-0 px-6 pt-6 pb-6 md:py-10 z-10 relative">
        
        {/* Simple Header */}
        <header className="flex justify-between items-center pb-6 border-b border-foreground/5 mb-8 shrink-0">
          <div className="flex items-center gap-3.5">
            {/* Avatar - glowing soft pulse circle */}
            <span className="w-9 h-9 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center relative shrink-0">
              <span className="w-3 h-3 rounded-full bg-accent animate-pulse" />
            </span>
            <div>
              <h1 className="text-base md:text-lg font-bold text-foreground font-display tracking-tight leading-tight">
                Ember
              </h1>
              <p className="text-xs text-muted-primary italic mt-0.5">
                "Here whenever you're ready."
              </p>
            </div>
          </div>

          <button
            onClick={() => signOut({ redirect: true, callbackUrl: "/" })}
            className="text-[11px] font-semibold text-muted-primary hover:text-foreground transition-colors py-2 px-3 rounded-lg hover:bg-foreground/5"
          >
            Leave Space
          </button>
        </header>

        {/* Conversation Area & Composer inside AiChat */}
        <main className="flex-1 flex flex-col min-h-0">
          <AiChat />
        </main>

      </div>
    </div>
  );
}
