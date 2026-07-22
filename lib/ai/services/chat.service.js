import { prisma } from "@/lib/prisma";
import { buildPrompt } from "../builders/prompt-builder";
import { generateTextResponse } from "../gemini/generate";

export class ChatService {
  /**
   * Sends a user message, loads history context, builds prompt, calls Gemini, and saves assistant response.
   * @param {string} userId - The authenticated user's ID.
   * @param {string} content - The text of the new message.
   * @returns {Promise<Object>} The saved assistant message record.
   */
  static async sendMessage(userId, content) {
    // 1. Retrieve or create the active conversation
    let conversation = await prisma.conversation.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: { userId },
      });
    }

    // 2. Save user message to database
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "user",
        content,
      },
    });

    // 3. Load user onboarding profile context
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    // 4. Load recent messages history (limit to last 10 messages for context window efficiency)
    const recentMessages = await prisma.message.findMany({
      where: { conversationId: conversation.id },
      orderBy: { createdAt: "asc" },
    });

    // Separate history from the current message
    const precedingHistory = recentMessages.slice(0, -1);
    const currentMsgObj = recentMessages[recentMessages.length - 1];

    // 5. Build prompt
    const prompt = buildPrompt({
      profile,
      history: precedingHistory.map((m) => ({
        role: m.role,
        content: m.content,
      })),
      currentMessage: currentMsgObj.content,
    });

    // 6. Generate response from Gemini
    const responseText = await generateTextResponse(prompt);

    // 7. Save and return the assistant response record
    const assistantMessage = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "assistant",
        content: responseText,
      },
    });

    return assistantMessage;
  }

  /**
   * Fetches all messages from the user's active conversation.
   * @param {string} userId - The user's ID.
   * @returns {Promise<Array>} List of messages.
   */
  static async getMessages(userId) {
    const conversation = await prisma.conversation.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    if (!conversation) {
      return [];
    }

    return prisma.message.findMany({
      where: { conversationId: conversation.id },
      orderBy: { createdAt: "asc" },
    });
  }
}
