"use server"

import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function loginAction(formData: FormData) {
  try {
    await signIn("credentials", formData)
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Väärä sähköposti tai salasana."
        default:
          return "Jokin meni vikaan."
      }
    }
    
    // Check if it's a redirect error (used by Next.js and NextAuth)
    if (error instanceof Error && error.message === "NEXT_REDIRECT") {
      throw error;
    }
    
    // Auth.js v5 throws a redirect error on success, but it's not always instance of AuthError
    // We need to rethrow it so Next.js handles the redirect
    if ((error as any).digest?.startsWith("NEXT_REDIRECT")) {
      throw error
    }

    throw error
  }
}
