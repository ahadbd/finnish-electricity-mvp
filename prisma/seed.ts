import { PrismaClient } from "@prisma/client"
import { hash } from "bcrypt"

const prisma = new PrismaClient()

async function main() {
  const pass = await hash("Admin123!", 10)
  await prisma.user.upsert({ 
    where: { email: "admin@local.fi" }, 
    update: {}, 
    create: { 
      email: "admin@local.fi", 
      password: pass, 
      role: "ADMIN" 
    } 
  })
  console.log("✅ Admin user created: admin@local.fi / Admin123!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
