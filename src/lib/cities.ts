export const FINNISH_CITIES = [
  { slug: "helsinki", name: "Helsinki", population: 658457 },
  { slug: "espoo", name: "Espoo", population: 299807 },
  { slug: "tampere", name: "Tampere", population: 249009 },
  { slug: "vantaa", name: "Vantaa", population: 239216 },
  { slug: "oulu", name: "Oulu", population: 210799 },
  { slug: "turku", name: "Turku", population: 198690 },
  { slug: "jyvaskyla", name: "Jyväskylä", population: 144484 },
  { slug: "lahti", name: "Lahti", population: 120027 },
  { slug: "kuopio", name: "Kuopio", population: 121584 },
  { slug: "kouvola", name: "Kouvola", population: 81286 },
  { slug: "pori", name: "Pori", population: 83672 },
  { slug: "joensuu", name: "Joensuu", population: 77952 },
  { slug: "lappeenranta", name: "Lappeenranta", population: 72875 },
  { slug: "hameenlinna", name: "Hämeenlinna", population: 68011 },
  { slug: "vaasa", name: "Vaasa", population: 67552 },
  { slug: "seinajoki", name: "Seinäjoki", population: 65286 },
  { slug: "rovaniemi", name: "Rovaniemi", population: 63986 },
  { slug: "mikkeli", name: "Mikkeli", population: 52438 },
  { slug: "kotka", name: "Kotka", population: 51305 },
  { slug: "salo", name: "Salo", population: 51070 },
  { slug: "porvoo", name: "Porvoo", population: 50745 },
  { slug: "kokkola", name: "Kokkola", population: 48205 },
  { slug: "lohja", name: "Lohja", population: 46682 },
  { slug: "hyvinkaa", name: "Hyvinkää", population: 46380 },
  { slug: "jarvenpaa", name: "Järvenpää", population: 44746 },
  { slug: "rauma", name: "Rauma", population: 39445 },
  { slug: "kajaani", name: "Kajaani", population: 36264 },
  { slug: "savonlinna", name: "Savonlinna", population: 32602 },
  { slug: "kerava", name: "Kerava", population: 37428 },
  { slug: "nokia", name: "Nokia", population: 34754 },
  { slug: "tornio", name: "Tornio", population: 21597 },
  { slug: "kemi", name: "Kemi", population: 20300 },
  { slug: "iisalmi", name: "Iisalmi", population: 20992 },
  { slug: "forssa", name: "Forssa", population: 17040 },
  { slug: "imatra", name: "Imatra", population: 26041 },
  { slug: "hamina", name: "Hamina", population: 20200 },
  { slug: "naantali", name: "Naantali", population: 19640 },
  { slug: "raisio", name: "Raisio", population: 24066 },
  { slug: "riihimaki", name: "Riihimäki", population: 29367 },
  { slug: "valkeakoski", name: "Valkeakoski", population: 20774 },
] as const

// Top 10 cities for navigation display
export const TOP_CITIES = FINNISH_CITIES.slice(0, 10)

// For static generation
export function getCityBySlug(slug: string) {
  return FINNISH_CITIES.find(c => c.slug === slug)
}
