"use client";

import React, { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/user/profile")
        .then((res) => res.json())
        .then((data) => {
          if (data?.onboardingCompleted) {
            router.push("/profile/chat");
          } else {
            router.push("/profile-setup");
          }
        })
        .catch(() => {
          router.push("/");
        });
    }
  }, [status, router]);

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (!isLogin && !name) {
      setError("Please enter your name.");
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        // Handle Sign In
        const result = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (result?.error) {
          setError(result.error || "Invalid email or password.");
        } else {
          // Fetch onboarding profile status
          const profileRes = await fetch("/api/user/profile");
          const profileData = await profileRes.json();
          setSuccess("Login successful! Redirecting...");
          setTimeout(() => {
            if (profileData?.onboardingCompleted) {
              router.push("/profile/chat");
            } else {
              router.push("/profile-setup");
            }
            router.refresh();
          }, 1500);
        }
      } else {
        // Handle Registration
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Something went wrong during registration.");
        } else {
          setSuccess("Account created successfully! Logging you in...");
          
          // Auto sign in after registration
          const signInResult = await signIn("credentials", {
            redirect: false,
            email,
            password,
          });

          if (signInResult?.error) {
            setError("Account created, but automatic login failed. Please sign in manually.");
            setIsLogin(true);
          } else {
            // New signups must go to profile setup
            setTimeout(() => {
              router.push("/profile-setup");
              router.refresh();
            }, 1500);
          }
        }
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col justify-center items-center px-6 relative overflow-hidden">
      
      {/* Soothing background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      {/* Back to Home Link */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-6 left-6 flex items-center gap-2 text-xs font-semibold text-muted-primary hover:text-white transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Home
      </button>

      {/* Main Container */}
      <div className="w-full max-w-md z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/15 border border-accent/30 mb-4">
            <span className="w-4.5 h-4.5 rounded-full bg-accent animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-white mb-2">
            {isLogin ? "Welcome back" : "Create your space"}
          </h1>
          <p className="text-sm text-muted-primary">
            {isLogin
              ? "Reconnect with your center, journals, and goals."
              : "Start your journey to emotional resilience and growth."}
          </p>
        </div>

        {/* Card */}
        <div className="bg-secondary-bg/35 border border-white/5 backdrop-blur-md shadow-2xl rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Name field (Signup only) */}
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-primary block">Name</label>
                <input
                  type="text"
                  placeholder="Maya or Leo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(34,197,94,0.15)]"
                />
              </div>
            )}

            {/* Email field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-primary block">Email Address</label>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(34,197,94,0.15)]"
              />
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-primary block">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(34,197,94,0.15)]"
              />
            </div>

            {/* Notifications / Alerts */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3 rounded-xl flex items-start gap-2.5">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="bg-accent/10 border border-accent/20 text-accent text-xs px-4 py-3 rounded-xl flex items-start gap-2.5">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{success}</span>
              </div>
            )}

            {/* Action Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent-muted text-white text-sm font-semibold py-3.5 rounded-xl transition-all shadow-md shadow-accent/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Please wait...
                </>
              ) : isLogin ? (
                "Log In"
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Toggle state footer */}
          <div className="mt-6 pt-5 border-t border-white/5 text-center text-xs">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setSuccess("");
              }}
              className="text-muted-primary hover:text-white transition-colors"
            >
              {isLogin ? (
                <>
                  Don't have an account? <span className="text-accent font-semibold">Sign Up</span>
                </>
              ) : (
                <>
                  Already have an account? <span className="text-accent font-semibold">Log In</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <p className="text-[10px] text-center text-muted-primary mt-6 max-w-xs mx-auto leading-relaxed">
          Ember is a secure space. By continuing, you agree to our anti-sticky non-addiction usage patterns.
        </p>
      </div>
    </div>
  );
}
