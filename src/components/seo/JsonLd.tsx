export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Sähköhinta.fi",
        url: "https://sahkohinta.fi",
        description: "Reaaliaikainen pörssisähkön hintaseuranta Suomessa",
        inLanguage: ["fi", "en", "sv"],
      },
      {
        "@type": "WebApplication",
        name: "Sähköhinta.fi",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        featureList: [
          "Real-time spot electricity prices",
          "Sauna timer with cheapest hours",
          "Savings calculator",
          "Electricity plan comparison",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is spot electricity?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Spot electricity is a contract where the price changes every hour based on the Nord Pool electricity exchange.",
            },
          },
          {
            "@type": "Question",
            name: "When is the cheapest time to use electricity?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Typically, the cheapest hours are at night between 01:00-05:00 and during weekends.",
            },
          },
          {
            "@type": "Question",
            name: "How much can I save with spot electricity?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Finnish households typically save 10-30% on their electricity bill by switching to spot pricing.",
            },
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
