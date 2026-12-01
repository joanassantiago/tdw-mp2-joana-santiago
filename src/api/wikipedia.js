const API_URL = "https://pt.wikipedia.org/w/api.php";
const EN_API_URL = "https://en.wikipedia.org/w/api.php";
const MAX_PLACES = 8;

const TOURIST_WORDS = [
  "igreja",
  "catedral",
  "sé de",
  "basílica",
  "capela",
  "mosteiro",
  "convento",
  "templo",
  "santuário",
  "mesquita",
  "sinagoga",
  "castelo",
  "palácio",
  "fortaleza",
  "forte",
  "torre",
  "muralha",
  "arco",
  "monumento",
  "memorial",
  "estátua",
  "museu",
  "galeria",
  "teatro",
  "ópera",
  "biblioteca",
  "praça",
  "ponte",
  "jardim",
  "parque",
  "miradouro",
  "elevador",
  "aquário",
  "zoológico",
  "mercado",
  "ruínas",
  "farol",
];

function isTouristPlace(page) {
  const text = `${page.title} ${page.description ?? ""}`.toLowerCase();
  return TOURIST_WORDS.some((word) => text.includes(word));
}

async function wikiFetch(params, apiUrl = API_URL) {
  const query = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    origin: "*",
    ...params,
  });

  const response = await fetch(`${apiUrl}?${query}`);
  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao contactar a Wikipédia`);
  }

  const json = await response.json();
  if (json.error) {
    throw new Error(`Wikipédia: ${json.error.info}`);
  }
  return json.query?.pages ?? [];
}

export async function fetchPlacesNear({ lat, lng }) {
  const nearby = await wikiFetch({
    generator: "geosearch",
    ggscoord: `${lat}|${lng}`,
    ggsradius: "10000",
    ggslimit: "500",
    prop: "description|langlinkscount",
  });

  const best = nearby
    .filter(isTouristPlace)
    .sort((a, b) => (b.langlinkscount ?? 0) - (a.langlinkscount ?? 0))
    .slice(0, MAX_PLACES * 2);

  if (best.length === 0) return [];

  const withImages = await wikiFetch({
    titles: best.map((p) => p.title).join("|"),
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: "800",
  });

  const imageByTitle = Object.fromEntries(
    withImages.map((p) => [p.title, p.thumbnail?.source]),
  );

  return best
    .filter((p) => imageByTitle[p.title])
    .slice(0, MAX_PLACES)
    .map((p) => ({
      id: p.pageid,
      title: p.title,
      description: p.description ?? "",
      image: imageByTitle[p.title],
      url: `https://pt.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
    }));
}

async function fetchSummary(title) {
  const [page] = await wikiFetch({
    prop: "extracts|pageprops|info",
    exintro: "1",
    explaintext: "1",
    exsentences: "2",
    ppprop: "disambiguation",
    inprop: "url",
    redirects: "1",
    titles: title,
  });

  if (!page || page.missing || page.pageprops || !page.extract) return null;

  const text = page.extract
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s+([,.])/g, "$1")
    .trim();

  return { text, url: page.fullurl };
}

export async function fetchCountrySummary({ name, officialName }) {
  return (await fetchSummary(name)) ?? (await fetchSummary(officialName));
}

async function fetchPageImage(title) {
  const [page] = await wikiFetch(
    {
      prop: "pageimages|pageprops",
      piprop: "thumbnail|name",
      pithumbsize: "1600",
      ppprop: "disambiguation",
      redirects: "1",
      titles: title,
    },
    EN_API_URL,
  );

  if (!page || page.missing || page.pageprops || !page.thumbnail) return null;
  if (page.pageimage.endsWith(".svg")) return null;
  return page.thumbnail.source;
}

export async function fetchCapitalPhoto({ capital, englishName }) {
  return (
    (await fetchPageImage(capital)) ??
    (await fetchPageImage(`${capital}, ${englishName}`))
  );
}
