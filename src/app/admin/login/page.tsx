"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card"
import { toast } from "sonner"

import { loginAction } from "@/actions/auth"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData()
    formData.append("email", email)
    formData.append("password", password)
    
    const result = await loginAction(formData)

    if (result) {
      toast.error(result)
      setLoading(false)
    } else {
      // If no error string returned, it means it's success (or redirecting)
      toast.success("Kirjautuminen onnistui!")
      // No need to push, the server action will handle the redirect
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md glass-card border-primary/20 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none" />
        <CardHeader className="text-center relative">
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20 shadow-inner">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight gradient-text">Ylläpito</CardTitle>
          <CardDescription className="text-base mt-2">
            Kirjaudu sisään hallinnoidaksesi sivustoa.
          </CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Sähköposti</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/40 focus:border-primary/40 outline-none transition-all placeholder:text-muted-foreground/30"
                placeholder="admin@sahkohinta.fi"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Salasana</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary/40 focus:border-primary/40 outline-none transition-all placeholder:text-muted-foreground/30"
                placeholder="••••••••"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full py-7 text-lg font-bold mt-6 shadow-xl shadow-primary/20 rounded-2xl"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Kirjaudutaan...</span>
                </div>
              ) : "Kirjaudu sisään"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t border-white/5 pt-8 pb-8 relative">
          <p className="text-sm text-muted-foreground">
            Takaisin <a href="/" className="text-primary font-semibold hover:underline">etusivulle</a>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
