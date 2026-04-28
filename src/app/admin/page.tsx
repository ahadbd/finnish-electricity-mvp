import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"

export default async function AdminDashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/admin/login")
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 gradient-text">Ylläpito Hallintapaneeli</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Artikkelit</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Hallitse blogikirjoituksia ja uutisia.</p>
            <div className="text-2xl font-bold">1 julkaistu</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Sähköyhtiöt</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Päivitä kumppanilinkit ja tarjoukset.</p>
            <div className="text-2xl font-bold">3 aktiivista</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Kävijätiedot</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Seuraa klikkauksia ja konversioita.</p>
            <div className="text-2xl font-bold">24h: 152</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
