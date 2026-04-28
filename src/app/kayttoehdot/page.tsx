import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Käyttöehdot | Sähköhinta.fi",
  description: "Sähköhinta.fi:n käyttöehdot.",
}

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-black mb-8 gradient-text">Käyttöehdot</h1>
      <p className="text-muted-foreground mb-6 text-sm">Päivitetty: 29.4.2026</p>

      <div className="prose dark:prose-invert max-w-none space-y-8">
        <section>
          <h2>1. Palvelun kuvaus</h2>
          <p>
            Sähköhinta.fi on ilmainen verkkopalvelu, joka näyttää reaaliaikaisia pörssisähkön 
            hintoja Suomessa. Palvelu tarjoaa myös sähkösopimuksien vertailun, säästölaskurin 
            ja saunalaskurin. Hintatiedot haetaan julkisista lähteistä (spot-hinta.fi API).
          </p>
        </section>

        <section>
          <h2>2. Hintatietojen tarkkuus</h2>
          <p>
            Pyrimme tarjoamaan mahdollisimman tarkkaa tietoa, mutta emme vastaa hintatietojen 
            oikeellisuudesta tai ajantasaisuudesta. Hinnat sisältävät arvonlisäveron (25,5 %) 
            mutta eivät siirtomaksuja, sähköveroa tai muita palvelumaksuja. 
            Tarkista lopullinen hinta aina sähkötoimittajaltasi.
          </p>
        </section>

        <section>
          <h2>3. Kumppanilinkit</h2>
          <p>
            Palvelu sisältää kumppanilinkkejä sähköyhtiöihin. Kun klikkaat kumppanilinkkiä 
            ja teet sopimuksen, saatamme saada siitä provision. Tämä ei vaikuta sinulle 
            esitettävään hintaan. Kumppanuudet eivät vaikuta vertailutuloksiin.
          </p>
        </section>

        <section>
          <h2>4. Vastuunrajoitus</h2>
          <p>
            Palvelu tarjotaan "sellaisenaan" ilman mitään takuita. Emme vastaa:
          </p>
          <ul>
            <li>Palvelun keskeytyksistä tai teknisistä ongelmista</li>
            <li>Hintatietojen epätarkkuuksista tai viiveistä</li>
            <li>Käyttäjän tekemistä päätöksistä hintatietojen perusteella</li>
            <li>Kolmansien osapuolten sivustojen sisällöstä</li>
          </ul>
        </section>

        <section>
          <h2>5. Immateriaalioikeudet</h2>
          <p>
            Kaikki Sähköhinta.fi:n sisältö, mukaan lukien design, tekstit, grafiikat ja 
            ohjelmistokoodi, on suojattu tekijänoikeudella. Sisällön kopiointi, muokkaaminen 
            tai jakaminen ilman lupaa on kielletty.
          </p>
        </section>

        <section>
          <h2>6. Maksupalvelut</h2>
          <p>
            Premium-tilaukset käsitellään Stripe-maksunvälityspalvelun kautta. 
            Tilauksen voi peruuttaa milloin tahansa. Palautukset käsitellään 
            tapauskohtaisesti.
          </p>
        </section>

        <section>
          <h2>7. Muutokset</h2>
          <p>
            Pidätämme oikeuden muuttaa näitä käyttöehtoja. Olennaisista muutoksista 
            ilmoitetaan palvelussa. Palvelun käytön jatkaminen muutosten jälkeen 
            katsotaan ehtojen hyväksymiseksi.
          </p>
        </section>

        <section>
          <h2>8. Sovellettava laki</h2>
          <p>
            Näihin ehtoihin sovelletaan Suomen lakia. Mahdolliset erimielisyydet 
            ratkaistaan Helsingin käräjäoikeudessa.
          </p>
        </section>

        <section>
          <h2>9. Yhteystiedot</h2>
          <p>
            <strong>Sähköposti:</strong> info@sahkohinta.fi
          </p>
        </section>
      </div>
    </div>
  )
}
