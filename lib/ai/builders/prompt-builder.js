import { SYSTEM_PROMPT } from "../gemini/prompts";

/**
 * Combines system prompt, profile info, history, and the new message into a single prompt.
 * @param {Object} params
 * @param {Object} [params.profile] - The User's Profile model details.
 * @param {Array<Object>} params.history - List of recent message objects { role, content }.
 * @param {string} params.currentMessage - The new user input string.
 * @returns {string} Fully-built prompt for Gemini.
 */
export function buildPrompt({ profile, history, currentMessage }) {
  let prompt = `${SYSTEM_PROMPT}\n\n`;

  if (profile) {
    prompt += `=== USER CONTEXT ===\n`;
    if (profile.bringsYouHere) {
      prompt += `- What brings them here: ${profile.bringsYouHere}\n`;
    }
    if (profile.strugglingWith) {
      prompt += `- What they've been feeling recently: ${profile.strugglingWith}\n`;
    }
    if (profile.currentSituation) {
      prompt += `- What usually affects them the most: ${profile.currentSituation}\n`;
    }
    if (profile.hopeToAchieve) {
      prompt += `- What they want to improve: ${profile.hopeToAchieve}\n`;
    }
    if (profile.customNotes) {
      prompt += `- Personal notes to keep in mind: ${profile.customNotes}\n`;
    }
    prompt += `====================\n\n`;
  }

  prompt += `=== CONVERSATION HISTORY ===\n`;
  if (history && history.length > 0) {
    history.forEach((msg) => {
      const speaker = msg.role === "user" ? "User" : "Ember";
      prompt += `${speaker}: ${msg.content}\n`;
    });
  }
  
  prompt += `User: ${currentMessage}\n`;
  prompt += `Ember: `;

  return prompt;
}
