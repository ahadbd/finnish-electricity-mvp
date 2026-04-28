"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    
    try {
      const res = await signIn("credentials", { 
        redirect: false, 
        email, 
        password 
      })
      
      if (res?.error) {
        setError("Virheelliset tunnukset. Tarkista sähköposti ja salasana.")
      } else {
        router.push("/admin")
      }
    } catch {
      setError("Jotain meni vikaan. Yritä uudelleen.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
      <form onSubmit={submit} className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl border dark:border-gray-800 shadow-xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-[#003580] dark:text-blue-500">⚡ Kirjaudu</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Hallitse pörssisähkö-alustaa</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold mb-1 block">Sähköposti</label>
            <input 
              type="email" 
              placeholder="admin@local.fi" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full px-4 py-3 border dark:border-gray-700 dark:bg-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition" 
              required 
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1 block">Salasana</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full px-4 py-3 border dark:border-gray-700 dark:bg-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition" 
              required 
            />
          </div>
        </div>
        
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg font-medium text-center">
            {error}
          </div>
        )}
        
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-[#003580] text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition shadow-lg disabled:opacity-50"
        >
          {loading ? "Kirjaudutaan..." : "Kirjaudu sisään"}
        </button>
      </form>
    </div>
  )
}
