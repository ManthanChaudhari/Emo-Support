"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/5 bg-background/80 backdrop-blur-md shrink-0">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 transition-opacity" 
          onClick={() => router.push("/")}
        >
          <span className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center relative shrink-0">
            <span className="w-3.5 h-3.5 rounded-full bg-accent animate-pulse" />
          </span>
          <div>
            <span className="text-base font-bold font-display tracking-tight text-white block leading-none">
              Ember
            </span>
            <span className="text-[10px] text-muted-primary italic mt-0.5 leading-none block">
              "Here whenever you're ready."
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-6 text-sm font-medium text-muted-primary">
          <button
            onClick={() => router.push("/profile/chat")}
            className={`transition-colors cursor-pointer text-xs md:text-sm font-semibold ${
              pathname === "/chat"
                ? "text-white font-bold border-b-2 border-accent pb-1 pt-1"
                : "hover:text-white"
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => router.push("/profile")}
            className={`transition-colors cursor-pointer text-xs md:text-sm font-semibold ${
              pathname === "/profile"
                ? "text-white font-bold border-b-2 border-accent pb-1 pt-1"
                : "hover:text-white"
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => signOut({ redirect: true, callbackUrl: "/" })}
            className="text-xs font-semibold text-muted-primary hover:text-white bg-foreground/5 hover:bg-foreground/10 transition-all py-2 px-3 rounded-lg border border-white/5 cursor-pointer"
          >
            Leave Space
          </button>
        </nav>
      </div>
    </header>
  );
}
