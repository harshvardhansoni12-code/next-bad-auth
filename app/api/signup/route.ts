import { NextRequest, NextResponse } from "next/server";
import { safeParse, z } from "zod";
import { PrismaClient } from "@prisma/client";
export async function POST(req: NextRequest) {
  const prisma = new PrismaClient();

  const userSchema = z.object({
    username: z.string().min(3).max(20),
    password: z.string().min(6).max(25),
    email: z.string().email(),
  });

  try {
    const body = await req.json();
    const result = userSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
        },
        { status: 400 }
      );
    }

    const { username, password, email } = result.data;

    const userCreate = await prisma.user.create({
      data: { username, password, email },
    });

    return NextResponse.json(
      {
        message: "User created successfully",
        userId: userCreate.id,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      {
        error: "Failed to create user",
      },
      { status: 500 }
    );
  }
}
