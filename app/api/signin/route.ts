import { NextResponse } from "next/server";
import { safeParse, z } from "zod";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { env } from "process";
export async function POST(req: Request, res: Response) {
  const userParsed = z.object({
    username: z.string().min(3).max(20),
    password: z.string().min(6).max(25),
  });
  //
  try {
    const body = await req.json();
    const SafeParsed = userParsed.safeParse(body);
    if (!SafeParsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { username, password } = SafeParsed.data;
    const prisma = new PrismaClient();

    const userCheck = await prisma.user.findFirst({
      where: {
        username: username,
        password: password,
      },
    });
    if (!userCheck) {
      return NextResponse.json({
        error: "User not found",
      });
    }

    const userId = userCheck.id;

    const token = jwt.sign({ userId }, env.JWT_SECRET as string);
    return NextResponse.json({
      msg: "User created successfully",
      token: token,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
