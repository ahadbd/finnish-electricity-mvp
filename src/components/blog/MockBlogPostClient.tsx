"use client"

import { useTranslation } from "@/providers/LanguageProvider"

export function MockBlogPostClient() {
  const { language } = useTranslation()

  if (language === "en") {
    return (
      <article className="max-w-3xl mx-auto prose dark:prose-invert py-10 px-4">
        <h1 className="text-4xl font-bold mb-4">What is spot electricity?</h1>
        <p className="lead">Spot electricity is an electricity contract where the price changes hourly according to the electricity exchange.</p>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 my-8">
          <h3 className="mt-0">Benefits:</h3>
          <ul>
            <li>Save money by timing usage to cheap hours</li>
            <li>Always market price, no expensive margins</li>
            <li>Environmentally friendly choice</li>
          </ul>
        </div>
        <p>In this article, we explain how you can benefit from spot electricity and why it is often the cheapest choice for households.</p>
      </article>
    )
  }

  if (language === "sv") {
    return (
      <article className="max-w-3xl mx-auto prose dark:prose-invert py-10 px-4">
        <h1 className="text-4xl font-bold mb-4">Vad är spot-el?</h1>
        <p className="lead">Spot-el är ett elavtal där elpriset ändras varje timme enligt elbörsen.</p>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 my-8">
          <h3 className="mt-0">Fördelar:</h3>
          <ul>
            <li>Spara pengar genom att styra användningen till billiga timmar</li>
            <li>Alltid marknadspris, inga dyra marginaler</li>
            <li>Miljövänligt val</li>
          </ul>
        </div>
        <p>I den här artikeln förklarar vi hur du kan dra nytta av spot-el och varför det ofta är det billigaste valet för hushåll.</p>
      </article>
    )
  }

  return (
    <article className="max-w-3xl mx-auto prose dark:prose-invert py-10 px-4">
      <h1 className="text-4xl font-bold mb-4">Mitä on pörssisähkö?</h1>
      <p className="lead">Pörssisähkö on sähkösopimus, jossa sähkön hinta vaihtuu tunneittain sähköpörssin mukaan.</p>
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 my-8">
        <h3 className="mt-0">Hyödyt:</h3>
        <ul>
          <li>Säästä rahaa ajoittamalla käyttöä halvoille tunneille</li>
          <li>Aina markkinahinta, ei kalliita katteita</li>
          <li>Ympäristöystävällinen valinta</li>
        </ul>
      </div>
      <p>Tässä artikkelissa kerromme, miten voit hyötyä pörssisähköstä ja miksi se on usein edullisin valinta suomalaisille kotitalouksille.</p>
    </article>
  )
}
