"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Editable fields
  const [bringsYouHere, setBringsYouHere] = useState("");
  const [strugglingWith, setStrugglingWith] = useState("");
  const [currentSituation, setCurrentSituation] = useState("");
  const [hopeToAchieve, setHopeToAchieve] = useState("");
  const [customNotes, setCustomNotes] = useState("");

  // Authentication check
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Fetch current profile data
  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/user/profile")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch profile");
          return res.json();
        })
        .then((data) => {
          if (data.profile) {
            setProfile(data.profile);
            setBringsYouHere(data.profile.bringsYouHere || "");
            setStrugglingWith(data.profile.strugglingWith || "");
            setCurrentSituation(data.profile.currentSituation || "");
            setHopeToAchieve(data.profile.hopeToAchieve || "");
            setCustomNotes(data.profile.customNotes || "");
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setError("Failed to load profile data.");
          setLoading(false);
        });
    }
  }, [status]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/user/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bringsYouHere,
          strugglingWith,
          currentSituation,
          hopeToAchieve,
          customNotes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save changes. Please try again.");
      }

      const data = await response.json();
      setProfile(data.profile);
      setSuccess("Profile updated successfully.");
      
      // Auto-clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="flex-grow overflow-y-auto max-w-2xl w-full mx-auto px-6 py-10 md:py-16 z-10">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white font-display tracking-tight">
            Your Profile Layout
          </h1>
          <p className="text-xs md:text-sm text-muted-primary mt-1.5 leading-relaxed">
            Customize the context Ember uses to hold space for you. Feel free to update this information whenever your circumstances evolve.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3.5 rounded-xl flex items-start gap-2.5">
              <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-accent/10 border border-accent/20 text-accent text-xs p-3.5 rounded-xl flex items-start gap-2.5">
              <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{success}</span>
            </div>
          )}

          {/* Field 1: What brings you here */}
          <div className="space-y-2">
            <label className="block text-xs md:text-sm font-bold text-white">
              What brings you here?
            </label>
            <input
              type="text"
              value={bringsYouHere}
              onChange={(e) => setBringsYouHere(e.target.value)}
              placeholder="e.g. Someone became distant, I overthink a lot"
              className="w-full bg-secondary-bg/30 border border-white/5 rounded-xl p-3.5 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all"
            />
          </div>

          {/* Field 2: Struggling with / Feelings */}
          <div className="space-y-2">
            <label className="block text-xs md:text-sm font-bold text-white">
              How have you been feeling recently?
            </label>
            <input
              type="text"
              value={strugglingWith}
              onChange={(e) => setStrugglingWith(e.target.value)}
              placeholder="e.g. Anxious, lonely, confused"
              className="w-full bg-secondary-bg/30 border border-white/5 rounded-xl p-3.5 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all"
            />
          </div>

          {/* Field 3: Current Situation / Stressors */}
          <div className="space-y-2">
            <label className="block text-xs md:text-sm font-bold text-white">
              What usually affects you the most?
            </label>
            <input
              type="text"
              value={currentSituation}
              onChange={(e) => setCurrentSituation(e.target.value)}
              placeholder="e.g. Someone replies late, feeling ignored"
              className="w-full bg-secondary-bg/30 border border-white/5 rounded-xl p-3.5 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all"
            />
          </div>

          {/* Field 4: Hope to Achieve / Improvements */}
          <div className="space-y-2">
            <label className="block text-xs md:text-sm font-bold text-white">
              What would you like to improve or achieve?
            </label>
            <input
              type="text"
              value={hopeToAchieve}
              onChange={(e) => setHopeToAchieve(e.target.value)}
              placeholder="e.g. Stop overthinking, focus on work, find peace"
              className="w-full bg-secondary-bg/30 border border-white/5 rounded-xl p-3.5 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all"
            />
          </div>

          {/* Field 5: Custom Notes */}
          <div className="space-y-2">
            <label className="block text-xs md:text-sm font-bold text-white">
              Additional custom notes for Ember
            </label>
            <textarea
              rows="4"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Write anything else you'd like Ember to keep in mind..."
              className="w-full bg-secondary-bg/30 border border-white/5 rounded-xl p-3.5 text-xs md:text-sm text-white placeholder-white/20 focus:border-accent focus:outline-none transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-accent hover:bg-accent-muted text-white font-bold py-3.5 rounded-xl text-xs md:text-sm transition-all shadow-md shadow-accent/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving Changes...
              </>
            ) : (
              "Save Profile Changes"
            )}
          </button>
        </form>
      </div>
    </main>
  );
}