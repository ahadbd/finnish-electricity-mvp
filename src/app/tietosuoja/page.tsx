import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tietosuojakäytäntö | Sähköhinta.fi",
  description: "Sähköhinta.fi:n tietosuojakäytäntö. Lue miten käsittelemme henkilötietojasi.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-black mb-8 gradient-text">Tietosuojakäytäntö</h1>
      <p className="text-muted-foreground mb-6 text-sm">Päivitetty: 29.4.2026</p>

      <div className="prose dark:prose-invert max-w-none space-y-8">
        <section>
          <h2>1. Yleistä</h2>
          <p>
            Sähköhinta.fi ("Palvelu") kunnioittaa käyttäjiensä yksityisyyttä. 
            Tämä tietosuojakäytäntö kuvaa, mitä tietoja keräämme, miten niitä käytämme ja miten suojaamme ne.
            Käsittelemme henkilötietoja EU:n yleisen tietosuoja-asetuksen (GDPR) mukaisesti.
          </p>
        </section>

        <section>
          <h2>2. Kerättävät tiedot</h2>
          <h3>2.1 Automaattisesti kerättävät tiedot</h3>
          <ul>
            <li><strong>Käyttötiedot:</strong> Sivulataukset, klikkaukset ja selaustiedot (Google Analytics 4)</li>
            <li><strong>Tekniset tiedot:</strong> Selaintyyppi, käyttöjärjestelmä, näytön koko</li>
            <li><strong>Evästeet:</strong> Toiminnalliset ja analytiikkaevästeet (käyttäjän suostumuksella)</li>
          </ul>

          <h3>2.2 Käyttäjän antamat tiedot</h3>
          <ul>
            <li><strong>Uutiskirje:</strong> Sähköpostiosoite (vapaaehtoinen)</li>
            <li><strong>Push-ilmoitukset:</strong> Selainkohtainen tunniste (vapaaehtoinen)</li>
            <li><strong>Hintahälytykset:</strong> Sähköposti ja kynnysarvot (vapaaehtoinen)</li>
          </ul>
        </section>

        <section>
          <h2>3. Tietojen käyttötarkoitus</h2>
          <ul>
            <li>Palvelun toimittaminen ja parantaminen</li>
            <li>Sähkön hintahälytysten lähettäminen</li>
            <li>Uutiskirjeen lähettäminen (suostumuksella)</li>
            <li>Käyttäjäkokemuksen analysointi (suostumuksella)</li>
            <li>Mainosten näyttäminen (suostumuksella)</li>
          </ul>
        </section>

        <section>
          <h2>4. Evästeet</h2>
          <p>Käytämme seuraavia evästetyyppejä:</p>
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2">Tyyppi</th>
                <th className="text-left p-2">Tarkoitus</th>
                <th className="text-left p-2">Suostumus</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-2">Välttämättömät</td>
                <td className="p-2">Kielivalinta, teema, istuntotiedot</td>
                <td className="p-2">Ei vaadi</td>
              </tr>
              <tr className="border-t">
                <td className="p-2">Analytiikka</td>
                <td className="p-2">Google Analytics 4, Vercel Analytics</td>
                <td className="p-2">Vaaditaan</td>
              </tr>
              <tr className="border-t">
                <td className="p-2">Mainonta</td>
                <td className="p-2">Google AdSense</td>
                <td className="p-2">Vaaditaan</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>5. Kolmannet osapuolet</h2>
          <p>Jaamme tietoja seuraavien palveluntarjoajien kanssa:</p>
          <ul>
            <li><strong>Google Analytics / AdSense</strong> — Analytiikka ja mainonta</li>
            <li><strong>Vercel</strong> — Hosting ja analytiikka</li>
            <li><strong>Sähköyhtiökumppanit</strong> — Klikkausten seuranta kumppanilinkeissä (anonymisoitu)</li>
          </ul>
        </section>

        <section>
          <h2>6. Oikeutesi</h2>
          <p>GDPR:n mukaisesti sinulla on oikeus:</p>
          <ul>
            <li>Tarkastaa sinusta kerätyt tiedot</li>
            <li>Pyytää tietojen oikaisua tai poistamista</li>
            <li>Peruuttaa suostumuksesi milloin tahansa</li>
            <li>Siirtää tietosi toiseen palveluun</li>
            <li>Tehdä valitus tietosuojavaltuutetulle</li>
          </ul>
        </section>

        <section>
          <h2>7. Yhteystiedot</h2>
          <p>
            Tietosuojaan liittyvissä kysymyksissä ota yhteyttä:<br />
            <strong>Sähköposti:</strong> privacy@sahkohinta.fi
          </p>
        </section>
      </div>
    </div>
  )
}
