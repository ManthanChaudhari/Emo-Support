"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import LandingFeatures from "../components/landing-features";
import InteractivePreview from "../components/interactive-preview";

export default function Home() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    if (status === "authenticated") {
      router.push("/profile/chat");
    }
  }, [status, router]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-accent/20 selection:text-white relative overflow-hidden">
      
      {/* Soft background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[130px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/30 flex items-center justify-center">
              <span className="w-3.5 h-3.5 rounded-full bg-accent animate-pulse" />
            </span>
            <span className="text-xl font-bold font-display tracking-tight text-white">
              Ember
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-primary">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#demo" className="hover:text-white transition-colors">
              Interactive Demo
            </a>
            <a href="#philosophy" className="hover:text-white transition-colors">
              Our Philosophy
            </a>
            <a href="#safety" className="hover:text-white transition-colors">
              Safety Boundaries
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {status === "authenticated" ? (
              <button
                onClick={() => router.push("/profile")}
                className="w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent hover:border-accent transition-colors"
                title="Open Profile"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            ) : (
              <>
                <button
                  onClick={() => router.push("/login")}
                  className="text-sm font-medium text-white hover:text-accent transition-colors"
                >
                  Log In
                </button>
                <button
                  onClick={() => router.push("/login")}
                  className="bg-accent hover:bg-accent-muted text-white text-sm font-semibold px-4.5 py-2.5 rounded-xl transition-all shadow-md shadow-accent/10"
                >
                  Start Journey
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted-primary hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-white/5 py-4 px-6 space-y-4 animate-fade-in">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-muted-primary hover:text-white"
            >
              Features
            </a>
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-muted-primary hover:text-white"
            >
              Interactive Demo
            </a>
            <a
              href="#philosophy"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-muted-primary hover:text-white"
            >
              Our Philosophy
            </a>
            <a
              href="#safety"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-muted-primary hover:text-white"
            >
              Safety Boundaries
            </a>
            <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
              {status === "authenticated" ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    router.push("/profile/chat");
                  }}
                  className="w-full bg-accent hover:bg-accent-muted text-white text-sm font-semibold py-2.5 rounded-xl transition-all"
                >
                  Open Chat
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push("/login");
                    }}
                    className="w-full py-2.5 text-center text-sm font-medium text-white hover:text-accent transition-colors"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push("/login");
                    }}
                    className="w-full bg-accent hover:bg-accent-muted text-white text-sm font-semibold py-2.5 rounded-xl transition-all"
                  >
                    Start Journey
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 md:pt-32 md:pb-36 px-6 max-w-7xl mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Sprinting to Self-Reflection
            </span>
            
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight font-display">
              Regain Your Center.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-green-300 to-emerald-400">
                Rebuild Your Self.
              </span>
            </h1>

            <p className="text-muted-primary text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              An AI-guided sanctuary for navigating relationship anxiety, attachment triggers, and emotional setbacks. Ground your thoughts, build resilience, and reconnect with your personal goals.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => router.push(status === "authenticated" ? "/profile/chat" : "/login")}
                className="w-full sm:w-auto bg-accent hover:bg-accent-muted text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-lg shadow-accent/10 hover:shadow-accent/20 text-base"
              >
                Start Free Reflection
              </button>
              <a
                href="#demo"
                className="w-full sm:w-auto text-center bg-white/5 hover:bg-white/10 text-white font-medium px-8 py-4 rounded-xl border border-white/10 transition-all text-base"
              >
                Try Interactive Demo
              </a>
            </div>

            {/* Glowing Ember Orb Visual */}
            <div className="relative mt-16 md:mt-24 max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10" />
              <div className="w-full aspect-[2/1] rounded-3xl bg-secondary-bg/25 border border-white/5 p-4 md:p-8 flex flex-col justify-between items-center relative overflow-hidden shadow-inner">
                {/* Simulated interface teaser */}
                <div className="absolute top-[20%] w-[80%] h-48 bg-gradient-to-r from-accent/5 to-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
                <div className="w-full flex items-center justify-between text-xs text-muted-primary border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    Active Space: Rebuilding Maya's Daily Flow
                  </div>
                  <span>Last entry: Today, 8:42 PM</span>
                </div>
                <div className="my-8 md:my-12 text-center z-20">
                  <span className="text-xs font-semibold text-accent uppercase tracking-widest block mb-2">
                    Emotional Insight
                  </span>
                  <p className="text-lg md:text-2xl text-white font-semibold max-w-xl mx-auto italic">
                    &ldquo;You noted feeling anxious when texts are late. Remember: response latency reflects schedules, not your value.&rdquo;
                  </p>
                </div>
                <div className="w-full flex justify-between items-center text-xs text-muted-primary pt-3 border-t border-white/5">
                  <span>Mood Score: 6.5/10</span>
                  <span className="text-accent">Goal Progress: 65% Completed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Users / Dilemma Section */}
        <section className="py-24 px-6 md:px-12 bg-secondary-bg/10 border-y border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2">
                  Recognizing the Loop
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
                  Who is Ember designed for?
                </h2>
                <p className="text-muted-primary text-base md:text-lg leading-relaxed mb-6">
                  Modern dating, digital triggers, and attachment styles can lock us in cycles of rumination. Ember is engineered specifically to disrupt these impulses.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 text-xs font-bold mt-1">✓</span>
                    <div>
                      <h4 className="text-white font-bold text-sm">The Overthinker & Anxious Attacher</h4>
                      <p className="text-muted-primary text-xs mt-0.5">Struggling with late replies, analyzing texts, or fearing abandonment.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 text-xs font-bold mt-1">✓</span>
                    <div>
                      <h4 className="text-white font-bold text-sm">The Heartbroken & Grieving</h4>
                      <p className="text-muted-primary text-xs mt-0.5">Recovering from recent breakups and struggling with sudden impulses to contact an ex.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 text-xs font-bold mt-1">✓</span>
                    <div>
                      <h4 className="text-white font-bold text-sm">The Disconnected Goal-Seeker</h4>
                      <p className="text-muted-primary text-xs mt-0.5">Recovering hobbies, habits, and self-identity that got buried in relationship stress.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive cards showing user journeys */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-secondary-bg/30 border border-white/5 backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-900/40 flex items-center justify-center text-sm font-semibold text-blue-300">
                      M
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">Anxious Maya</h4>
                      <p className="text-xs text-muted-primary">26 • Marketing Specialist</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-primary leading-relaxed italic mb-4">
                    &ldquo;When lonely at night, I feel an urgent impulse to text my ex. Ember's Emergency Pause helps me breathe and wait out the urge.&rdquo;
                  </p>
                  <span className="text-[10px] uppercase font-bold text-accent tracking-wider bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                    Defused impulses
                  </span>
                </div>

                <div className="p-6 rounded-2xl bg-secondary-bg/30 border border-white/5 backdrop-blur-md">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-900/40 flex items-center justify-center text-sm font-semibold text-accent">
                      L
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">Overthinking Leo</h4>
                      <p className="text-xs text-muted-primary">31 • Software Engineer</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-primary leading-relaxed italic mb-4">
                    &ldquo;I keep checking social media statuses. Ember walks me through the Control Matrix so I focus on my goals instead of details.&rdquo;
                  </p>
                  <span className="text-[10px] uppercase font-bold text-accent tracking-wider bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
                    Habit Redirected
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <LandingFeatures />

        {/* Interactive Simulator Section */}
        <InteractivePreview />

        {/* Philosophy Section */}
        <section id="philosophy" className="py-24 px-6 md:px-12 bg-secondary-bg/10 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
                The <span className="text-accent">Anti-Sticky</span> Philosophy
              </h2>
              <p className="text-muted-primary text-base md:text-lg">
                We design Ember for emotional resolution, not application retention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-background/50 border border-white/5 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0 border border-accent/25">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Designed to be Closed</h3>
                  <p className="text-muted-primary text-sm leading-relaxed">
                    Ember's UX does not have feed scrolls, streaks, or gamification algorithms that penalize you for taking breaks. Once you feel grounded and write your entry, we explicitly recommend you close the tab and experience the offline world.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-background/50 border border-white/5 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0 border border-accent/25">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Focus on Self-Reliance</h3>
                  <p className="text-muted-primary text-sm leading-relaxed">
                    The core prompt structure of the AI is strictly designed to act as a mirror, not a companion or surrogate attachment. We prevent users from developing codependent relationships with the AI, constantly redirecting them to their personal agency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Boundaries / Mandate Section */}
        <section id="safety" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
          <div className="bg-red-950/10 border border-red-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Crucial Safety Boundaries
            </h2>
            <p className="text-muted-primary text-sm md:text-base leading-relaxed mb-6">
              Ember is a space for self-reflection and resilience building. It is critical to recognize the boundaries of our digital companion:
            </p>
            <ul className="space-y-3.5 text-sm text-muted-primary">
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 font-bold shrink-0">•</span>
                <span><strong>Not a Therapist:</strong> Ember does not provide clinical therapy, psychoanalysis, or licensed medical treatment.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 font-bold shrink-0">•</span>
                <span><strong>No Diagnoses:</strong> Ember never diagnoses psychiatric conditions (e.g., Clinical Depression, Anxiety Disorders).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-400 font-bold shrink-0">•</span>
                <span><strong>Automated Safeguard Filters:</strong> If our classification system detects phrases indicating self-harm, severe clinical despair, or danger, it halts conversational responses immediately and displays crisis help channels.</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-accent/15 border border-accent/30 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              </span>
              <span className="text-base font-bold tracking-tight text-white">
                Ember
              </span>
            </div>
            <p className="text-xs text-muted-primary">
              Building resilience, step by step.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs text-muted-primary justify-center">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">GDPR compliance</a>
            <a href="#" className="hover:text-white transition-colors">Crisis Support Resources</a>
          </div>

          <p className="text-xs text-muted-primary text-center md:text-right">
            &copy; {new Date().getFullYear()} Ember App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
