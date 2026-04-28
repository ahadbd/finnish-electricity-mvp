"use client"

export default function PremiumSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center">
          <span className="text-4xl">🎉</span>
        </div>
        <h1 className="text-3xl font-black mb-4">Kiitos tilauksestasi!</h1>
        <p className="text-muted-foreground mb-8">
          Olet nyt Premium-käyttäjä. Mainokset on piilotettu, hintahälytykset ja historiadata ovat käytössäsi.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:scale-105 transition-transform"
        >
          ⚡ Takaisin etusivulle
        </a>
      </div>
    </div>
  )
}
