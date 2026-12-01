const BASE_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = import.meta.env.VITE_RESTCOUNTRIES_KEY;

const LIST_FIELDS = [
  "names.common",
  "names.translations.por",
  "codes.alpha_3",
  "flag.url_svg",
  "capitals",
  "region",
  "population",
  "area",
].join(",");

async function apiFetch(path) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao contactar a REST Countries`);
  }

  const json = await response.json();
  return json.data;
}

function toCountry(raw) {
  return {
    code: raw.codes.alpha_3,
    name: raw.names.translations?.por?.common ?? raw.names.common,
    flag: raw.flag.url_svg,
    capital: raw.capitals?.[0]?.name ?? "—",
    region: raw.region,
    population: raw.population,
    area: raw.area?.kilometers ?? 0,
  };
}

export async function fetchAllCountries() {
  const all = [];
  let offset = 0;
  let more = true;

  while (more) {
    const data = await apiFetch(
      `?limit=100&offset=${offset}&response_fields=${LIST_FIELDS}`, //só consegue ir buscar no máximo 100 países de cada vez
    );
    all.push(...data.objects);
    more = data.meta.more;
    offset += data.meta.count;
  }

  return all.filter((raw) => raw.codes?.alpha_3).map(toCountry);
}

const DETAIL_FIELDS = [
  "names.common",
  "names.official",
  "names.translations.por",
  "codes.alpha_3",
  "flag.url_svg",
  "capitals",
  "region",
  "subregion",
  "population",
  "area",
  "currencies",
  "languages",
  "borders",
  "timezones",
].join(",");

export async function fetchCountry(code) {
  const data = await apiFetch(
    `/codes.alpha_3/${code}?response_fields=${DETAIL_FIELDS}`,
  );

  if (data.objects.length === 0) {
    throw new Error(`Não existe nenhum país com o código "${code}"`);
  }

  const raw = data.objects[0];
  return {
    ...toCountry(raw),
    officialName: raw.names.translations?.por?.official ?? raw.names.official,
    englishName: raw.names.common,
    subregion: raw.subregion,
    currencies: raw.currencies ?? [],
    languages: (raw.languages ?? []).map((l) => l.native_name ?? l.name),
    borders: raw.borders ?? [],
    timezones: raw.timezones ?? [],
    capitalCoords: raw.capitals?.[0]?.coordinates ?? null,
  };
}
