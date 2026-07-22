import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { ChatService } from "@/lib/ai/services/chat.service";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const messages = await ChatService.getMessages(user.id);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Chat GET error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const body = await req.json();
    const { message } = body;
    
    if (!message || !message.trim()) {
      return NextResponse.json({ message: "Message content is required." }, { status: 400 });
    }

    const reply = await ChatService.sendMessage(user.id, message.trim());
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat POST error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
