"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

interface ProfileData {
  firstName: string;
  lastName: string;
  specialty: string;
  documentUrl?: string;
}

export async function saveProfile(data: ProfileData) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const userId = (session.user as any).id as string;

  // Upsert: create if not exists, update if exists
  const profile = await prisma.profile.upsert({
    where: { userId },
    update: {
      firstName: data.firstName,
      lastName: data.lastName,
      specialty: data.specialty,
      ...(data.documentUrl && { documentUrl: data.documentUrl }),
    },
    create: {
      userId,
      firstName: data.firstName,
      lastName: data.lastName,
      specialty: data.specialty,
      documentUrl: data.documentUrl,
    },
  });

  revalidatePath("/dashboard/profile");
  return profile;
}

export async function getProfile() {
  const session = await getServerSession(authOptions);

  if (!session?.user) return null;

  const userId = (session.user as any).id as string;

  return await prisma.profile.findUnique({
    where: { userId },
  });
}
