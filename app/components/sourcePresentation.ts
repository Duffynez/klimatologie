// Jak se záznam katalogu zdrojů ukáže na kartě: krátký typ, rok a tlačítka.
// Modul nemá žádné importy, aby jej šlo načíst i v testech bez sestavení a aby do prohlížeče
// nepřitáhl celý katalog. Data v app/data/sources.ts se nemění, sjednocuje se až zobrazení.

export type PresentableSource = {
  id: string;
  year: number;
  yearLabel?: string;
  category: string;
  type: string;
  driveFileId?: string;
  archiveRelation?: "source-copy" | "related-material";
  availability?: "open-access" | "archived";
  externalUrl?: string;
  externalLinkLabel?: string;
  openAccessUrl?: string;
  openAccessLinkLabel?: string;
};

function plain(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("cs");
}

// ---------------------------------------------------------------------------------------------
// Typ zdroje. Katalog má v poli `type` stovky volných popisů. Karta a filtr ukazují krátký
// číselník, volný popis zůstává na kartě menším písmem.
// ---------------------------------------------------------------------------------------------

export const sourceKindOrder = ["study", "review", "data", "report", "method", "book", "law", "press", "image", "web"] as const;
export type SourceKind = (typeof sourceKindOrder)[number];

export const sourceKindLabels: Record<SourceKind, string> = {
  study: "Studie",
  review: "Přehled studií",
  data: "Data",
  report: "Zpráva",
  method: "Metodika a dokumentace",
  book: "Kniha",
  law: "Zákon či smlouva",
  press: "Tisk",
  image: "Obrázek",
  web: "Web",
};

// Když popis typu neobsahuje žádné rozlišující slovo, rozhodne kategorie záznamu.
const kindByCategory: Record<string, SourceKind> = {
  science: "study",
  book: "book",
  politics: "law",
  organization: "web",
};

// Slova, která rozhodnou bez ohledu na pořadí v popisu.
const pressWords = /novinov|zpravodaj|tiskov|agenturni|v tisku|odborneho tisku/;
const reviewWords = /prehledov|systematicky prehled|mapujici prehled|rychly prehled|odborny (?:\w+ )?prehled|recenzovany souhrn|metaanalyz|syntez|hodnotic/;
const lawWords = /zakon|umluv|smernic|narizeni|dohod|usneseni|stanovisko|rozhodnuti|parlamentni navrh|mezinarodni protokol/;
const assessmentWords = /vlivu na zivotni prostredi/;

// Ostatní slova soutěží polohou: vyhrává to, které stojí v popisu nejdřív.
// „Studie a datový soubor“ je studie, „Datový soubor a popis metody“ jsou data.
// Třetí položka omezuje pravidlo na jednu kategorii záznamu.
const positionalWords: Array<[RegExp, SourceKind, string?]> = [
  [/fotografi|mikrofotografi|obrazov|snimek|ilustrac/, "image"],
  [/licenc|podmink|vysvetleni/, "web"],
  [/\bhistorie\b|historicky popis|katalog|zaznam kulturniho|muzejni|slovnikove heslo|komentar distributora|umeleck/, "web", "organization"],
  [/metadata|dokumentac|metodik|priruc|metodick\w* (?:postup|dokument|popis|pokyn|vyklad|protokol|stranka)|\bpostup\b|protokol|definice|standard|slovnik|evidencni list|pruvodce|doporuceni|specifikace|kalibracni (?:sluzba|stupnice)/, "method"],
  [/popis|vyklad|princip/, "method", "organization"],
  [/popis|vyklad/, "study", "science"],
  [/\bdata\b|\bdat\b|datov\w+ (?:soubor|portal|sad|archiv|priloh|souhrn|zaznam|produkt)|databaz|tabulk|statistik[ay]\b|statistick\w+ (?:vykaz|setreni)|\bkod\b|denni souhrny|stanicni\w* mereni|profily z|vystupy|udaj|evidence|archiv zaznamu|odhad sklizne|zaznam mereni|\bmapa\b|atlas|hlaseni/, "data"],
  [/zprav|rocenk|strategick|prezentace|\breport\b|analyza kontrolniho|souhrn studie|oznameni spravce|stenograficky/, "report"],
  [/vyhodnoceni/, "report", "organization"],
  [/knih|knizni|ucebnic|monografi|roman/, "book"],
  [/studi|\bprace\b|analyz|pokus|experiment|porovnani|srovnani|rozbor|clanek|clanku|prispevek|disertac|preprint|abstrakt|rukopis|aplikac|pouziti|overeni|zkouska|vyhodnoceni|projekc/, "study"],
];

export function sourceKind(source: Pick<PresentableSource, "type" | "category">): SourceKind {
  const type = plain(source.type);
  if (pressWords.test(type)) return "press";
  if (reviewWords.test(type) || (source.category === "science" && /\bprehled\b/.test(type))) return "review";
  if (source.category !== "science" && lawWords.test(type) && !/^histori/.test(type)) return "law";
  if (assessmentWords.test(type)) return "report";
  if (/\bdata$/.test(type)) return "data";

  let best: SourceKind | undefined;
  let bestPosition = Infinity;
  for (const [words, kind, onlyCategory] of positionalWords) {
    if (onlyCategory && onlyCategory !== source.category) continue;
    const position = type.search(words);
    if (position >= 0 && position < bestPosition) {
      best = kind;
      bestPosition = position;
    }
  }
  return best ?? kindByCategory[source.category] ?? "web";
}

/** Volný popis typu z katalogu, pokud říká víc než krátký štítek. */
export function sourceTypeDetail(source: Pick<PresentableSource, "type" | "category">) {
  const label = sourceKindLabels[sourceKind(source)];
  return plain(source.type) === plain(label) ? null : source.type;
}

// ---------------------------------------------------------------------------------------------
// Rok a období.
// ---------------------------------------------------------------------------------------------

/** Text roku na kartě. Nedatované stránky mají v katalogu „přístup 2026“, tedy rok, kdy jsme je otevřeli. */
export function sourceYearText(source: Pick<PresentableSource, "year" | "yearLabel">) {
  const label = source.yearLabel;
  if (!label) return String(source.year);
  const access = /^přístup (\d{4})$/.exec(label);
  return access ? `bez data, otevřeno ${access[1]}` : label;
}

export const sourcePeriods = [
  { value: "do-1899", label: "Do roku 1899", from: -Infinity, to: 1899 },
  { value: "1900-1949", label: "1900–1949", from: 1900, to: 1949 },
  { value: "1950-1999", label: "1950–1999", from: 1950, to: 1999 },
  { value: "2000-2009", label: "2000–2009", from: 2000, to: 2009 },
  { value: "2010-2019", label: "2010–2019", from: 2010, to: 2019 },
  { value: "od-2020", label: "Od roku 2020", from: 2020, to: Infinity },
] as const;
export type SourcePeriod = (typeof sourcePeriods)[number]["value"];

export function sourceInPeriod(year: number, period: SourcePeriod | "all") {
  if (period === "all") return true;
  const range = sourcePeriods.find((item) => item.value === period);
  return range ? year >= range.from && year <= range.to : true;
}

// ---------------------------------------------------------------------------------------------
// Tlačítka karty. Katalog má u odkazů stovky vlastních popisků. Tlačítko dostane jeden z několika
// stálých popisků a původní konkrétní popisek se ukáže menším písmem pod ním.
// ---------------------------------------------------------------------------------------------

export type SourceActionRole = "text" | "data" | "image" | "source" | "record" | "page" | "archive" | "download";

export const sourceActionLabels: Record<SourceActionRole, string> = {
  text: "Číst plný text",
  data: "Otevřít data",
  image: "Otevřít obrázek",
  source: "Otevřít zdroj",
  record: "Záznam u vydavatele (DOI)",
  page: "Stránka zdroje",
  archive: "Archivní kopie",
  download: "Stáhnout kopii",
};

export type SourceAction = {
  href: string;
  role: SourceActionRole;
  label: string;
  /** Upřesnění z katalogu, například „v PubMed Central“ nebo „PDF“. */
  note: string | null;
  /** Celý původní popisek z katalogu, pokud ho záznam má. Karta ho ukáže po najetí myší. */
  original: string | null;
  /** První tlačítko s obsahem je plné, ostatní obrysová. */
  primary: boolean;
};

// Pořadí tlačítek na kartě: nejdřív obsah, potom záznamy o zdroji, nakonec archiv.
const roleOrder: SourceActionRole[] = ["text", "data", "image", "source", "record", "page", "archive", "download"];
const contentRoles = new Set<SourceActionRole>(["text", "data", "image", "source", "archive"]);

// Slova původních popisků. Vyhrává to, které stojí v popisku nejdřív: „Stáhnout veřejná data a jejich
// popis“ jsou data, „Otevřít popis dat a licence“ je stránka o zdroji.
const archiveLabelWords = /archivni kopi/;
const labelWords: Array<[RegExp, SourceActionRole]> = [
  [/zaznam|metadata|abstrakt|shrnuti|popis|katalog|overit|ukazk|puvodni adres|puvodni umisteni|\bstrank[ua]\b|portal|rozcestnik|\bdoi\b/, "page"],
  [/fotografi|\bobraz|snimek|snimk[yu]\b|ilustrac|grafik|\bmap[ayu]\b|\bjpg\b|\bpng\b/, "image"],
  [/\bdata\b|\bdat\b|datov|skript|\bkod|tabulk|slozk|soubor|\bcsv\b|\bjson\b|\bzip\b|netcdf|mrizk|vyrez|teploty|index|mereni|statisti|databaz|\brad[uy]?\b|vypoc|hodnot|podklad|vysled|vystup|odhad|udaj|srazk|prutok|profil|vrstv|sesit|\bsit\b|\bxlsx?\b|\btxt\b|uloziste/, "data"],
  [/text|upln\w* popis|zneni|clanek|clanku|clanky|zprav|studi|rukopis|verzi|kapitol|knih|preklad|\bpdf\b|sken|priruc|dokument|rozhodnuti|stanovisko|usneseni|zakon|umluv|protokol|\btisk|metodik|navod|manual|publikac|rocenk|sbornik|vydani|disertac|svazek|dodat|priloh|bulletin|encyklik|preprint|kopii|stranu|cislo|vyhodnoceni|strategi|dohod|materialy/, "text"],
];
const archiveHosts = /^https?:\/\/(?:web\.archive\.org|archive\.org|webarchive\.)/;
const dataFileAddress = /\.(?:json|csv|txt|nc|zip|xlsx?|py|dat|tsv|geojson|tar\.gz|gz)(?:[?#]|$)/i;
const textFileAddress = /\.pdf(?:[?#]|$)/i;

const textKinds = new Set<SourceKind>(["study", "review", "report", "method", "book", "law"]);

function roleByKind(kind: SourceKind): SourceActionRole {
  if (kind === "data") return "data";
  if (kind === "image") return "image";
  return textKinds.has(kind) ? "text" : "source";
}

function roleByLabel(label: string): SourceActionRole {
  const words = plain(label);
  if (archiveLabelWords.test(words)) return "archive";
  let best: SourceActionRole = "source";
  let bestPosition = Infinity;
  for (const [pattern, role] of labelWords) {
    const position = words.search(pattern);
    if (position >= 0 && position < bestPosition) {
      best = role;
      bestPosition = position;
    }
  }
  return best;
}

// Z původního popisku zůstane jen to, co stálý popisek neříká: „Číst plný text v PubMed Central“
// dá „v PubMed Central“, „Otevřít plný text (PDF)“ dá „PDF“.
function noteFromLabel(label: string, role: SourceActionRole) {
  let note = label.trim().replace(/^(?:Otevřít|Číst|Stáhnout|Zobrazit|Ověřit)\s+/u, "");
  if (role === "text" || role === "archive") note = note.replace(/^(?:otevřený |úplný |veřejný )?plný text\s*/u, "");
  if (role === "archive") note = note.replace(/^archivní kopi[ie]\s*/u, "");
  if (role === "data") note = note.replace(/^(?:veřejná |otevřená )?data\s*(?=$|\(|na |v |u |ve )/u, "");
  note = note.trim();
  const brackets = /^\((.+)\)$/u.exec(note);
  if (brackets) note = brackets[1];
  if (!note || plain(note) === plain(sourceActionLabels[role])) return null;
  return note;
}

const driveView = (id: string) => `https://drive.google.com/file/d/${id}/view`;
const driveDownload = (id: string) => `https://drive.google.com/uc?export=download&id=${id}`;

/**
 * Tlačítka karty ve stálém pořadí.
 *
 * Pravidla:
 * 1. `externalUrl` na doi.org je „Záznam u vydavatele (DOI)“. Jen když je to jediný odkaz otevřeně
 *    dostupného zdroje, vede přímo k obsahu a dostane popisek podle typu zdroje.
 * 2. Odkaz s vlastním popiskem v katalogu (`externalLinkLabel`, `openAccessLinkLabel`) se zařadí
 *    podle prvního rozlišujícího slova popisku: záznam či popis je „Stránka zdroje“, obrázek
 *    „Otevřít obrázek“, data a skripty „Otevřít data“, texty „Číst plný text“, archivní kopie
 *    „Archivní kopie“, cokoli jiného „Otevřít zdroj“.
 * 3. Odkaz bez popisku se zařadí podle typu zdroje. Je-li vedle něj ještě `openAccessUrl`, je
 *    `externalUrl` „Stránka zdroje“, pokud nevede přímo na soubor.
 * 4. Kopie na našem disku je „Archivní kopie“. Kopie v internetovém archivu jen tehdy, když stejný
 *    obsah nabízí už jiný odkaz karty. Jinak je to text ke čtení s poznámkou „kopie v Internet Archive“.
 */
export function sourceActions(source: PresentableSource): SourceAction[] {
  const kind = sourceKind(source);
  const actions: Array<Omit<SourceAction, "primary" | "label" | "original"> & { label?: string; original?: string }> = [];
  const external = source.externalUrl;
  const openAccess = source.openAccessUrl && source.openAccessUrl !== external ? source.openAccessUrl : undefined;
  const isOpen = source.availability === "open-access";

  if (external) {
    const label = source.externalLinkLabel;
    let role: SourceActionRole;
    if (/^https?:\/\/(?:dx\.)?doi\.org\//.test(external)) {
      role = !openAccess && isOpen ? roleByKind(kind) : "record";
      // Vlastní popisek může říct, že DOI vede rovnou k datům nebo textu.
      const labelled = label ? roleByLabel(label) : null;
      if (labelled && labelled !== "page" && labelled !== "source") role = labelled;
      const note = label ? noteFromLabel(label, role) : role === "record" ? null : "přes DOI";
      actions.push({ href: external, role, note, original: label });
    } else if (label) {
      role = roleByLabel(label);
      actions.push({ href: external, role, note: noteFromLabel(label, role), original: label });
    } else if (openAccess) {
      role = dataFileAddress.test(external) ? "data" : textFileAddress.test(external) ? roleByKind(kind) : "page";
      actions.push({ href: external, role, note: null });
    } else {
      actions.push({ href: external, role: isOpen ? roleByKind(kind) : "page", note: null });
    }
  }

  if (openAccess) {
    const label = source.openAccessLinkLabel;
    const inArchive = archiveHosts.test(openAccess);
    let role: SourceActionRole = label ? roleByLabel(label) : roleByKind(kind);
    // Kopie v internetovém archivu bývá jediný volně čitelný text. Popisek „Archivní kopie“ dostane,
    // jen když stejný obsah nabízí už první odkaz.
    const duplicate = inArchive && !label && actions.some((action) => action.role === role);
    if (duplicate) role = "archive";
    const note = label ? noteFromLabel(label, role) : duplicate ? "Internet Archive" : inArchive ? "kopie v Internet Archive" : null;
    actions.push({ href: openAccess, role, note, original: label });
  }

  if (source.driveFileId) {
    const related = source.archiveRelation === "related-material";
    actions.push({ href: driveView(source.driveFileId), role: "archive", label: related ? "Související soubor" : undefined, note: "Google Drive" });
    actions.push({ href: driveDownload(source.driveFileId), role: "download", label: related ? "Stáhnout související soubor" : undefined, note: null });
  }

  const ordered = actions
    .map((action, index) => ({ action, index }))
    .sort((a, b) => roleOrder.indexOf(a.action.role) - roleOrder.indexOf(b.action.role) || a.index - b.index)
    .map(({ action }) => action);
  // Plné je první tlačítko s obsahem. Když karta vede jen na záznamy, je plná stránka zdroje.
  let primaryIndex = ordered.findIndex((action) => contentRoles.has(action.role));
  if (primaryIndex < 0) primaryIndex = Math.max(0, ordered.findIndex((action) => action.role === "page"));

  return ordered.map((action, index) => ({
    ...action,
    label: action.label ?? sourceActionLabels[action.role],
    original: action.original ?? null,
    primary: index === primaryIndex,
  }));
}
