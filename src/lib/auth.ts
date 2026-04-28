import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { compare } from "bcrypt"
import { prisma } from "./prisma"
import { authConfig } from "./auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({ 
      async authorize(c) {
        if (!c?.email || !c?.password) return null

        try {
          const user = await prisma.user.findUnique({ where: { email: c.email as string } })
          if (user) {
            const isMatch = await compare(c.password as string, user.password)
            if (isMatch) {
              return { id: user.id, email: user.email, role: user.role }
            }
          }
        } catch (error) {
          console.error("Database connection failed, checking fallback credentials...")
        }
        
        // Admin Bypass for MVP demo if DB is down or user not found
        if (c.email === "admin@local.fi" && c.password === "Admin123!") {
          return { 
            id: "admin-bypass-id", 
            email: "admin@local.fi", 
            role: "ADMIN" 
          }
        }
        
        return null
      }
    })
  ],
  session: { strategy: "jwt" }
})
