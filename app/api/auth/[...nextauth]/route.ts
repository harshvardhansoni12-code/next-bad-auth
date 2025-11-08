import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth from "next-auth/next";
import { Prisma, PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { env } from "process";
import jwt from "jsonwebtoken";
import next from "next";
import { TURBOPACK_CLIENT_BUILD_MANIFEST } from "next/dist/shared/lib/constants";
import { email } from "zod";
const handlers = NextAuth({
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. "Sign in with...")
      name: "Credentials",
      // `credentials` is used to generate a form on the sign in page.
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials) return null;
        try {
          const prisma = new PrismaClient();
          const user = await prisma.user.findUnique({
            where: {
              username: credentials.username,
            },
          });

          if (user && user.password === credentials.password) {
            return {
              id: String(user.id),
              username: user.username,
              email: user.email,
            };
          } else {
            return null;
          }
        } catch (error) {
          console.log("Auth error:", error);
          return null;
        }
      },
    }),
  ],
});

export { handlers as GET, handlers as POST };
