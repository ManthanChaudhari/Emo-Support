"use client";

import React, { useState } from "react";

const featuresData = [
  {
    id: "pause",
    title: "Emergency Pause Mode",
    subtitle: "Defuse instant impulses",
    description: "Struggling with the urge to send an impulse text or check social media? Activate the 15-minute lock. Guided by rhythmic breathing cues and grounding tasks, it gives your prefrontal cortex time to reboot before you react.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    badge: "Most Popular",
  },
  {
    id: "chat",
    title: "Reflection-First AI Companion",
    subtitle: "A non-judgmental mirror",
    description: "An AI companion trained to help you look inward. Ember doesn't tell you how to live your life or offer easy advice. Instead, it asks thought-provoking questions, challenges cognitive distortions, and checks assumptions.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    id: "journal",
    title: "Structured Daily Journaling",
    subtitle: "Track patterns, not just words",
    description: "Log your mood and energy levels daily. Capture wins, lessons, and gratitude. Ember automatically extracts core emotional categories and triggers (like social media checks or delayed replies) to show weekly trends.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    id: "recovery",
    title: "Purpose Recovery & Goal Tracker",
    subtitle: "Rebuild your sense of self",
    description: "When attachment spirals start, it's easy to lose track of yourself. Ember highlights small, actionable goals (e.g., read, fitness, hobbies) and reminds you of your core values when you need them most.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "exercises",
    title: "Active Reflection Exercises",
    subtitle: "Evidence vs. Assumptions",
    description: "Engage in cognitive framing tools. Separate 'Things I Can Control' from 'Things I Cannot Control' in our interactive matrix, or compose a Future Self Letter to check your progress 6 months from now.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
  {
    id: "safety",
    title: "Robust Privacy & Boundaries",
    subtitle: "Your sanctuary is secure",
    description: "Anonymized PII parsing before sending queries to LLMs, full data portability (export to JSON/CSV), and a permanent GDPR single-click delete. Plus crisis filters to keep you absolutely safe.",
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function LandingFeatures() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="features" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Engineered for <span className="text-accent">Resilience</span>
        </h2>
        <p className="text-muted-primary text-lg md:text-xl">
          Ember equips you with psychological tools and reflection prompts to regain your peace of mind and build a solid foundation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuresData.map((feature) => (
          <div
            key={feature.id}
            onMouseEnter={() => setActiveId(feature.id)}
            onMouseLeave={() => setActiveId(null)}
            className={`relative p-8 rounded-2xl bg-secondary-bg/40 border border-white/5 backdrop-blur-md transition-all duration-300 flex flex-col justify-between ${
              activeId === feature.id
                ? "border-accent/30 shadow-[0_0_25px_rgba(34,197,94,0.1)] -translate-y-1"
                : ""
            }`}
          >
            {feature.badge && (
              <span className="absolute top-4 right-4 bg-accent/15 text-accent text-xs font-semibold px-2.5 py-1 rounded-full border border-accent/20">
                {feature.badge}
              </span>
            )}
            <div>
              <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center mb-6 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{feature.title}</h3>
              <p className="text-xs font-medium text-accent uppercase tracking-widest mb-4">
                {feature.subtitle}
              </p>
              <p className="text-muted-primary text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex items-center text-sm font-medium text-accent hover:text-accent-muted transition-colors cursor-pointer group">
              Explore this module
              <svg
                className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
