import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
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
      include: { profile: true },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      onboardingCompleted: user.profile?.onboardingCompleted || false,
      profile: user.profile || null,
    });
  } catch (error) {
    console.error("Profile GET error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      bringsYouHere,
      strugglingWith,
      hopeToAchieve,
      currentSituation,
      longTermGoals,
      copingActivities,
      customNotes,
    } = body;

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const profileData = {
      bringsYouHere,
      strugglingWith,
      hopeToAchieve,
      currentSituation,
      longTermGoals,
      copingActivities,
      customNotes,
      onboardingCompleted: true,
    };

    // Upsert Profile
    const updatedProfile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: profileData,
      create: {
        userId: user.id,
        ...profileData,
      },
    });

    return NextResponse.json({
      message: "Profile updated successfully.",
      profile: updatedProfile,
    });
  } catch (error) {
    console.error("Profile POST error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
