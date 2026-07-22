"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AiChat from "../../../components/ai-chat";

export default function ChatPage() {
  const router = useRouter();

  return (
    <div className="w-full flex-1 min-h-0 bg-background text-foreground font-sans relative overflow-hidden flex flex-col">
      
      {/* Main chat viewport container */}
      <div className="max-w-2xl w-full mx-auto flex-1 flex flex-col min-h-0 px-4 md:px-6 pt-4 pb-4 md:py-6 z-10 relative">
        
        {/* Conversation Area & Composer inside AiChat */}
        <main className="flex-1 flex flex-col min-h-0 w-full">
          <AiChat />
        </main>

      </div>
    </div>
  );
}
