"use client";

import React, { useState, useEffect } from "react";

const sampleThoughts = [
  {
    thought: "He read my message 3 hours ago but hasn't replied. He is definitely ignoring me and doesn't care about me anymore.",
    distortions: ["Mind Reading", "Catastrophizing", "Emotional Reasoning"],
    analysis: "You assume you know his intent without direct evidence. You're predicting the worst-case scenario and letting the anxiety dictate reality.",
    reframe: "He read the message but might be busy, driving, or tired. His delay is not a definitive statement on my self-worth or our relationship. Let's focus on my own evening plan."
  },
  {
    thought: "I skipped my meditation and reading habit today. I'm completely failing my recovery goals and will never get better.",
    distortions: ["All-or-Nothing Thinking", "Overgeneralization"],
    analysis: "You are looking at your habits in black-and-white terms. One skipped day does not negate your past progress or determine your future capability.",
    reframe: "Missing one day is a normal part of building habits. I can acknowledge the slip-up and choose to read for just 5 minutes right now or start fresh tomorrow."
  },
  {
    thought: "If I don't check her social media status right now, I will go crazy with anxiety. I have to know if she's online.",
    distortions: ["Emotional Reasoning", "Labeling / Impulse Override"],
    analysis: "You are confusing a temporary feeling of anxiety with a permanent state of need. The urge is a wave that peaks and then naturally subsides if not fed.",
    reframe: "I feel intense anxiety, but I do not HAVE to act on it. Checking will only reset the cycle. I can sit with this discomfort for 5 minutes and see it pass."
  }
];

export default function InteractivePreview() {
  // Simulator select state
  const [activeTab, setActiveTab] = useState("timer");

  // Timer states
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerPhase, setTimerPhase] = useState("Idle"); // "Inhale", "Hold", "Exhale", "Hold-Out"
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [circleScale, setCircleScale] = useState(1);

  // Reality Checker states
  const [selectedThoughtIndex, setSelectedThoughtIndex] = useState(0);
  const [showAnalysis, setShowAnalysis] = useState(false);

  // Breathing timer logic
  useEffect(() => {
    let interval = null;
    if (timerRunning) {
      // 15 seconds loop representing one full box-breathing cycle
      // 4s Inhale, 4s Hold, 4s Exhale, 3s Hold
      const runCycle = () => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            return 15; // Loop back
          }
          return prev - 1;
        });
      };
      
      interval = setInterval(runCycle, 1000);
    } else {
      setTimerPhase("Idle");
      setSecondsLeft(15);
      setCircleScale(1);
    }

    return () => clearInterval(interval);
  }, [timerRunning]);

  // Adjust circles & phrases based on seconds left in the 15-second cycle
  useEffect(() => {
    if (!timerRunning) return;

    if (secondsLeft > 11) {
      setTimerPhase("Inhale");
      // Scale from 1 to 1.5 during 4 seconds
      const progress = (15 - secondsLeft) / 4;
      setCircleScale(1 + progress * 0.5);
    } else if (secondsLeft > 7) {
      setTimerPhase("Hold");
      setCircleScale(1.5);
    } else if (secondsLeft > 3) {
      setTimerPhase("Exhale");
      // Scale down from 1.5 to 1.0 during 4 seconds
      const progress = (11 - secondsLeft) / 4;
      setCircleScale(1.5 - progress * 0.5);
    } else {
      setTimerPhase("Pause");
      setCircleScale(1.0);
    }
  }, [secondsLeft, timerRunning]);

  const activeThought = sampleThoughts[selectedThoughtIndex];

  return (
    <section id="demo" className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-t border-white/5">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-semibold px-3 py-1 bg-accent/10 rounded-full border border-accent/25">
          Interactive Preview
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mt-4 mb-4">
          Experience Ember <span className="text-accent">Instantly</span>
        </h2>
        <p className="text-muted-primary text-lg">
          Take a look at how Ember's interactive grounding and cognitive reframing mechanics function in real time.
        </p>
      </div>

      <div className="bg-secondary-bg/25 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-lg shadow-2xl flex flex-col md:flex-row">
        {/* Tabs sidebar */}
        <div className="w-full md:w-1/3 bg-background/40 border-r border-white/5 p-6 flex flex-row md:flex-col gap-4">
          <button
            onClick={() => setActiveTab("timer")}
            className={`flex-1 md:flex-none text-left p-4 rounded-xl transition-all ${
              activeTab === "timer"
                ? "bg-secondary-bg text-white border-l-2 border-accent"
                : "text-muted-primary hover:text-white hover:bg-white/5"
            }`}
          >
            <div className="font-bold text-base md:text-lg mb-1 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
              Emergency Pause
            </div>
            <p className="text-xs text-muted-primary hidden md:block mt-1">
              Rhythmic box-breathing to defuse immediate emotional urges.
            </p>
          </button>
          <button
            onClick={() => setActiveTab("distortion")}
            className={`flex-1 md:flex-none text-left p-4 rounded-xl transition-all ${
              activeTab === "distortion"
                ? "bg-secondary-bg text-white border-l-2 border-accent"
                : "text-muted-primary hover:text-white hover:bg-white/5"
            }`}
          >
            <div className="font-bold text-base md:text-lg mb-1 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
              Reality Checker
            </div>
            <p className="text-xs text-muted-primary hidden md:block mt-1">
              Break down automatic negative thoughts and isolate biases.
            </p>
          </button>
        </div>

        {/* Tab content area */}
        <div className="flex-1 p-8 md:p-12 min-h-[420px] flex flex-col justify-between">
          {activeTab === "timer" && (
            <div className="flex flex-col items-center justify-between h-full flex-1">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Emergency Breathing Ring</h3>
                <p className="text-sm text-muted-primary max-w-md mx-auto">
                  Box breathing calms the nervous system and interrupts the impulse cycle. Try it for a few seconds.
                </p>
              </div>

              {/* Animated Ring */}
              <div className="relative w-48 h-48 flex items-center justify-center my-6">
                <div
                  className="absolute inset-0 rounded-full bg-accent/5 border border-accent/20 transition-all duration-1000 ease-in-out"
                  style={{ transform: `scale(${circleScale})` }}
                />
                <div
                  className="absolute w-36 h-36 rounded-full bg-accent/10 border-2 border-accent/40 flex flex-col items-center justify-center transition-all duration-1000 ease-in-out"
                  style={{ transform: `scale(${circleScale * 0.9})` }}
                >
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                    {timerPhase === "Idle" ? "Ready" : timerPhase}
                  </span>
                  {timerRunning && (
                    <span className="text-2xl font-bold text-white mt-1">
                      {secondsLeft > 11
                        ? secondsLeft - 11
                        : secondsLeft > 7
                        ? secondsLeft - 7
                        : secondsLeft > 3
                        ? secondsLeft - 3
                        : secondsLeft}
                      s
                    </span>
                  )}
                </div>
              </div>

              {/* Guidelines / Control */}
              <div className="text-center w-full max-w-sm mt-4">
                <p className="text-accent font-medium h-6 text-sm mb-6 transition-all duration-500">
                  {timerPhase === "Inhale" && "Slowly breathe in, expanding your chest..."}
                  {timerPhase === "Hold" && "Keep the lungs full, release tension..."}
                  {timerPhase === "Exhale" && "Gently release the breath, letting go..."}
                  {timerPhase === "Pause" && "Hold the empty space, stay present..."}
                  {timerPhase === "Idle" && "Click start to begin the grounding cycle"}
                </p>

                <button
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`w-full py-3.5 px-6 rounded-xl font-semibold transition-all ${
                    timerRunning
                      ? "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                      : "bg-accent hover:bg-accent-muted text-white shadow-lg shadow-accent/20"
                  }`}
                >
                  {timerRunning ? "Pause Simulator" : "Start Simulator"}
                </button>
              </div>
            </div>
          )}

          {activeTab === "distortion" && (
            <div className="flex flex-col h-full justify-between flex-1">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Cognitive Reality Checker</h3>
                <p className="text-sm text-muted-primary mb-6">
                  Select a typical negative thought loop below to see how Ember categorizes distortions and helps reframe it.
                </p>

                {/* Pre-defined Thought Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {sampleThoughts.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedThoughtIndex(idx);
                        setShowAnalysis(false);
                      }}
                      className={`text-left p-3 rounded-xl border text-xs transition-all ${
                        selectedThoughtIndex === idx
                          ? "bg-accent/10 border-accent/40 text-white"
                          : "bg-background/25 border-white/5 text-muted-primary hover:border-white/10"
                      }`}
                    >
                      <span className="font-semibold block text-accent mb-1">Scenario {idx + 1}</span>
                      <span className="line-clamp-1">{item.thought}</span>
                    </button>
                  ))}
                </div>

                {/* Main Thought Box */}
                <div className="bg-background/80 border border-white/5 rounded-xl p-5 mb-6">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-2">
                    Raw Rumination
                  </span>
                  <p className="text-white italic text-sm md:text-base leading-relaxed">
                    &ldquo;{activeThought.thought}&rdquo;
                  </p>
                </div>

                {/* Output Analysis */}
                {showAnalysis ? (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block mb-1">
                        Detected Distortions
                      </span>
                      <div className="flex flex-wrap gap-2 mt-1.5">
                        {activeThought.distortions.map((dist, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-900/40 text-blue-300 text-xs px-2.5 py-1 rounded-md border border-blue-800/50"
                          >
                            {dist}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-blue-950/20 border border-blue-900/25 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-blue-300 mb-1">Cognitive Assessment</h4>
                      <p className="text-muted-primary text-xs leading-relaxed">
                        {activeThought.analysis}
                      </p>
                    </div>

                    <div className="bg-accent/5 border border-accent/15 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-accent mb-1">Evidence-Based Reframe</h4>
                      <p className="text-white text-xs md:text-sm leading-relaxed">
                        {activeThought.reframe}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center py-8">
                    <button
                      onClick={() => setShowAnalysis(true)}
                      className="bg-accent hover:bg-accent-muted text-white text-sm font-semibold py-3 px-6 rounded-xl shadow-lg shadow-accent/20 transition-all flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      Identify Distortions & Reframe
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
