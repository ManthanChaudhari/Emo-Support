"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

// Option lists
const step1Options = [
  "Someone became distant",
  "I overthink a lot",
  "I get attached too quickly",
  "I feel lonely",
  "I've lost motivation",
  "I don't feel confident",
  "I want to understand myself better",
  "I'm feeling emotionally overwhelmed",
  "Something else",
];

const step2Options = [
  "Anxious",
  "Sad",
  "Lonely",
  "Confused",
  "Hopeful",
  "Tired",
  "Empty",
  "Angry",
  "Calm",
  "Motivated",
];

const step3Options = [
  "Someone replies late",
  "Being ignored",
  "Feeling rejected",
  "Being misunderstood",
  "Comparing myself to others",
  "Feeling left out",
  "Making mistakes",
  "Being alone",
  "Work stress",
  "Family stress",
];

const step4Options = [
  "Stop overthinking",
  "Become emotionally stronger",
  "Feel more confident",
  "Focus on my work again",
  "Build healthy habits",
  "Move forward",
  "Improve my relationships",
  "Understand myself better",
  "Find more peace",
];

export default function ProfileSetupPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  // Steps: 1 (Brings Here), 2 (Feelings), 3 (Stressors), 4 (Improvements), 5 (Custom notes), 6 (Completion Screen)
  const [step, setStep] = useState(1);
  
  // Selected lists (arrays of strings)
  const [bringsHere, setBringsHere] = useState([]);
  const [feelings, setFeelings] = useState([]);
  const [stressors, setStressors] = useState([]);
  const [improvements, setImprovements] = useState([]);
  const [customNotes, setCustomNotes] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Block unauthorized users
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // If already onboarding completed, skip setup
  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/user/profile")
        .then((res) => res.json())
        .then((data) => {
          if (data.onboardingCompleted) {
            router.push("/profile/chat");
          }
        })
        .catch((err) => console.log(err));
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Toggle selection utility
  const toggleSelection = (option, list, setList) => {
    if (list.includes(option)) {
      setList(list.filter((o) => o !== option));
    } else {
      setList([...list, option]);
    }
  };

  const handleNext = () => {
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSkip = () => {
    // Clear list if skipped to match optional profile design
    if (step === 1) setBringsHere([]);
    if (step === 2) setFeelings([]);
    if (step === 3) setStressors([]);
    if (step === 4) setImprovements([]);
    if (step === 5) setCustomNotes("");
    
    setStep((prev) => prev + 1);
  };

  const saveAndProceed = async () => {
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bringsYouHere: bringsHere.join(", "),
          strugglingWith: feelings.join(", "),
          currentSituation: stressors.join(", "),
          hopeToAchieve: improvements.join(", "),
          customNotes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save profile. Please try again.");
      }

      setStep(6); // Go to completion screen
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-hidden flex flex-col justify-center items-center px-6 py-12 transition-colors duration-300">
      
      {/* Glow elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-xl z-10 space-y-6">
        
        {/* Progress Bar & Setup Title Header */}
        {step < 6 && (
          <div className="text-center space-y-4">
            <div>
              <span className="text-[10px] font-bold text-accent bg-accent/15 border border-accent/20 px-3 py-1.5 rounded-full uppercase tracking-wider">
                Help Me Understand You Better
              </span>
            </div>
            
            <p className="text-xs text-muted-primary max-w-md mx-auto leading-relaxed">
              This helps me understand you better so our conversations can be more personal and meaningful. There are no right or wrong answers, and you can change these anytime.
            </p>

            {/* Step indicators */}
            <div className="w-full h-1 bg-secondary-bg rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-muted-primary font-semibold uppercase tracking-wider">
              <span>Step {step} of 5</span>
              <span>{Math.round((step / 5) * 100)}% Complete</span>
            </div>
          </div>
        )}

        {/* Outer Container Card */}
        <div className="bg-secondary-bg/35 border border-white/5 dark:border-white/5 backdrop-blur-md shadow-2xl rounded-2xl p-6 md:p-8">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3.5 rounded-xl mb-6 flex items-start gap-2.5">
              <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: What brings you here? (cards) */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h2 className="text-lg md:text-xl font-bold text-white mb-1">What brings you here today?</h2>
                <span className="text-[10px] text-muted-primary block">Select all that apply • You can skip this step if you'd like</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
                {step1Options.map((opt) => {
                  const isSelected = bringsHere.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleSelection(opt, bringsHere, setBringsHere)}
                      className={`text-left p-3.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                          : "bg-background/40 border-white/5 text-muted-primary hover:border-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Feelings (Chips) */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h2 className="text-lg md:text-xl font-bold text-white mb-1">How have you been feeling recently?</h2>
                <span className="text-[10px] text-muted-primary block">Select all that apply • You can skip this step if you'd like</span>
              </div>

              <div className="flex flex-wrap gap-2.5 justify-center sm:justify-start">
                {step2Options.map((opt) => {
                  const isSelected = feelings.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleSelection(opt, feelings, setFeelings)}
                      className={`px-4 py-2.5 rounded-full border text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                          : "bg-background/40 border-white/5 text-muted-primary hover:border-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Stressors / Affects most (cards) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h2 className="text-lg md:text-xl font-bold text-white mb-1">What usually affects you the most?</h2>
                <span className="text-[10px] text-muted-primary block">Select all that apply • You can skip this step if you'd like</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
                {step3Options.map((opt) => {
                  const isSelected = stressors.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleSelection(opt, stressors, setStressors)}
                      className={`text-left p-3.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                          : "bg-background/40 border-white/5 text-muted-primary hover:border-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Goals / Improve (cards) */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h2 className="text-lg md:text-xl font-bold text-white mb-1">What would you like to improve?</h2>
                <span className="text-[10px] text-muted-primary block">Select all that apply • You can skip this step if you'd like</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
                {step4Options.map((opt) => {
                  const isSelected = improvements.includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleSelection(opt, improvements, setImprovements)}
                      className={`text-left p-3.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-accent/15 border-accent text-accent shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                          : "bg-background/40 border-white/5 text-muted-primary hover:border-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Anything to let me know? (Free text) */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center sm:text-left">
                <h2 className="text-lg md:text-xl font-bold text-white mb-1">Is there anything you'd like me to know?</h2>
                <span className="text-[10px] text-muted-primary block">This step is completely optional</span>
              </div>

              <textarea
                rows="4"
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                placeholder="You don't have to explain everything. Just write whatever comes to mind... Or it's okay if you're not sure where to begin."
                className="w-full bg-background/40 border border-white/10 rounded-xl p-4 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all resize-none"
              />
            </div>
          )}

          {/* STEP 6: Completion Screen */}
          {step === 6 && (
            <div className="text-center space-y-6 py-6 animate-fade-in">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/15 text-accent mb-2">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl md:text-2xl font-bold text-white font-display">
                  We're All Set
                </h2>
                <p className="text-xs md:text-sm text-muted-primary max-w-sm mx-auto leading-relaxed">
                  Thank you for sharing that with me. I'll use this to better understand you during our conversations. You can update these answers anytime.
                </p>
              </div>

              <button
                onClick={() => {
                  router.push("/profile/chat");
                  router.refresh();
                }}
                className="w-full bg-accent hover:bg-accent-muted text-white text-xs md:text-sm font-bold py-3.5 rounded-xl transition-all shadow-md shadow-accent/15"
              >
                Start Talking
              </button>
            </div>
          )}

          {/* Navigation Controls */}
          {step < 6 && (
            <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-white/5">
              
              {/* Back or placeholder spacer */}
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold py-3.5 rounded-xl text-xs md:text-sm transition-all"
                >
                  Back
                </button>
              ) : (
                <div className="flex-1" />
              )}

              {/* Skip Button */}
              <button
                type="button"
                onClick={handleSkip}
                className="text-xs font-semibold text-muted-primary hover:text-white transition-colors py-3.5 px-4"
              >
                Skip Step
              </button>

              {/* Next or Save Button */}
              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 bg-accent hover:bg-accent-muted text-white font-bold py-3.5 rounded-xl text-xs md:text-sm transition-all shadow-md shadow-accent/10"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={saveAndProceed}
                  disabled={saving}
                  className="flex-1 bg-accent hover:bg-accent-muted text-white font-bold py-3.5 rounded-xl text-xs md:text-sm transition-all shadow-md shadow-accent/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save & Finish"
                  )}
                </button>
              )}

            </div>
          )}

          {/* Microcopy footnote */}
          {step < 6 && (
            <p className="text-[10px] text-center text-muted-primary mt-4 italic">
              {step === 1 && "This builds the baseline focus for our reflection space."}
              {step === 2 && "We adapt the supportiveness of our tone based on this."}
              {step === 3 && "Recognizing triggers is the first step to checking them."}
              {step === 4 && "These improvements represent your recovery goals."}
              {step === 5 && "Write as little or as much as you need."}
            </p>
          )}

        </div>

      </div>
    </div>
  );
}
