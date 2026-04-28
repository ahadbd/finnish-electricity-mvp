import { prisma } from "@/lib/prisma"
import AffiliateClient from "./AffiliateClient"

export default async function AffiliateSidebar() {
  let providers = await prisma.provider.findMany({ 
    where: { isActive: true } 
  }).catch(() => [])

  if (providers.length === 0) {
    providers = [
      { id: "1", name: "Fortum", link: "https://www.fortum.fi", badge: "Suosittu" },
      { id: "2", name: "Helen", link: "https://www.helen.fi", badge: "Ekologinen" },
      { id: "3", name: "Väre", link: "https://vare.fi", badge: "Edullinen" },
    ] as any
  }
  
  return <AffiliateClient providers={providers as any} />
}

