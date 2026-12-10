import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { db } from "./db";

export const auth = betterAuth({
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    sendResetPassword: async ({ url, user }) => {
      if (process.env.NODE_ENV === "development") {
        console.log(`Password reset for ${user.email}: ${url}`);
      }
    },
  },

  emailVerification: {
    sendVerificationEmail: async ({ url, user }) => {
      if (process.env.NODE_ENV === "development") {
        console.log(`Email verification for ${user.email}: ${url}`);
      }
    },
  },

  // Google is only enabled when both keys exist
  socialProviders:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},

  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "student",
        input: false, // users cannot pick their own role
      },
    },
  },

  plugins: [nextCookies()], // keep last
});

export type Session = typeof auth.$Infer.Session;