import { auth, signOut } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/admin/login")
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <aside className="w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-800 p-6 hidden md:block">
        <h2 className="text-xl font-black text-[#003580] dark:text-blue-500 mb-8 flex items-center gap-2">
          <span>⚡</span> Admin
        </h2>
        <nav className="space-y-1">
          <a href="/admin" className="block px-4 py-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-[#003580] dark:text-blue-400 font-bold">Dashboard</a>
          <a href="/admin/affiliates" className="block px-4 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium">Kumppanit</a>
          <a href="/admin/blog" className="block px-4 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium">Blogi</a>
          <a href="/admin/seo" className="block px-4 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium">SEO</a>
          <a href="/admin/analytics" className="block px-4 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium">Analytiikka</a>
        </nav>
      </aside>
      
      <div className="flex-1 flex flex-col">
        <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-800 px-8 py-4 flex justify-between items-center shadow-sm">
          <h1 className="font-bold text-gray-800 dark:text-gray-100">Hallintapaneeli</h1>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/admin/login" }) }}>
            <button className="text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition">
              Kirjaudu ulos
            </button>
          </form>
        </header>
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
