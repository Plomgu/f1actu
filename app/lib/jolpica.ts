/**
 * Accès aux données F1 via Jolpica (https://api.jolpi.ca), le successeur
 * communautaire de l'API Ergast. Gratuit, sans clé, limité à 4 requêtes/s
 * et 500 requêtes/heure : les réponses sont donc mises en cache par Next.
 */
import { driverPages } from "../pilotes/driver-data";

const BASE_URL = "https://api.jolpi.ca/ergast/f1";

export const F1_DATA_REVALIDATE = 1800; // 30 min

/** Identifiants Jolpica qui diffèrent de ceux utilisés sur le site. */
const DRIVER_ID_ALIASES: Record<string, string> = {
  arvid_lindblad: "lindblad",
};

/** Noms d'écuries courts, identiques à ceux du reste du site. */
const TEAM_SHORT: Record<string, string> = {
  mercedes: "Mercedes",
  ferrari: "Ferrari",
  mclaren: "McLaren",
  red_bull: "Red Bull Racing",
  alpine: "Alpine",
  haas: "Haas",
  rb: "Racing Bulls",
  williams: "Williams",
  audi: "Audi",
  cadillac: "Cadillac",
  aston_martin: "Aston Martin",
};

const driverNameById: Record<string, string> = Object.fromEntries(
  Object.values(driverPages).map((d) => [d.standingsId, d.name]),
);

/** Pilotes du classement 2026 sans fiche sur le site. */
const FINAL_2026_EXTRA_NAMES: Record<string, string> = {
  tsunoda: "Yuki Tsunoda",
  hirakawa: "Ryo Hirakawa",
  camara: "Rafael Câmara",
};

export type JolpicaDriver = { driverId: string; givenName: string; familyName: string };
export type JolpicaConstructor = { constructorId: string; name: string };

export function siteDriverId(jolpicaId: string) {
  return DRIVER_ID_ALIASES[jolpicaId] ?? jolpicaId;
}

/** Nom affiché : celui de la fiche pilote du site, sinon prénom + nom. */
export function driverName(driver: JolpicaDriver) {
  return driverNameById[siteDriverId(driver.driverId)] ?? `${driver.givenName} ${driver.familyName}`;
}

export function teamName(team: JolpicaConstructor) {
  return TEAM_SHORT[team.constructorId] ?? team.name;
}

/** Récupère `MRData` d'un point d'accès Jolpica, ou lève une erreur. */
export async function fetchJolpica<T = Record<string, unknown>>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`, {
    next: { revalidate: F1_DATA_REVALIDATE },
    // Jolpica refuse le User-Agent par défaut de Node (HTTP 403).
    headers: { accept: "application/json", "User-Agent": "Mozilla/5.0 (compatible; LiveF1Bot/1.0)" },
  });
  if (!res.ok) throw new Error(`Jolpica ${path} : HTTP ${res.status}`);
  const data = await res.json();
  return data.MRData as T;
}

type DriverStandingsData = {
  StandingsTable: {
    season: string;
    StandingsLists: {
      round: string;
      DriverStandings: { position?: string; positionText: string; points: string; Driver: JolpicaDriver }[];
    }[];
  };
};

type ConstructorStandingsData = {
  StandingsTable: {
    season: string;
    StandingsLists: {
      round: string;
      ConstructorStandings: { position?: string; positionText: string; points: string; Constructor: JolpicaConstructor }[];
    }[];
  };
};

export type DriverStanding = { position: number; driverId: string; name: string; points: number };
export type ConstructorStanding = { position: number; teamId: string; name: string; points: number };

/**
 * Classement final 2026 (après la pénalité de Lando Norris à Abou Dhabi),
 * relevé sur formula1.com le 8 décembre 2026. Il sert tant que Jolpica ne
 * fournit pas mieux : API bloquée (défi Cloudflare, HTTP 403), classement
 * 2026 incomplet, ou saison 2027 pas encore commencée.
 */
const FINAL_2026_ROUNDS = 23;

const FINAL_2026_DRIVERS: DriverStanding[] = (
  [
    ["antonelli", 442], ["max_verstappen", 341], ["russell", 294], ["norris", 284], ["hamilton", 283],
    ["leclerc", 262], ["piastri", 200], ["hadjar", 130], ["lawson", 91], ["gasly", 54],
    ["lindblad", 38], ["colapinto", 35], ["bearman", 24], ["bortoleto", 15], ["hulkenberg", 14],
    ["sainz", 11], ["ocon", 7], ["alonso", 7], ["albon", 5], ["tsunoda", 1],
    ["hirakawa", 1], ["stroll", 0], ["bottas", 0], ["perez", 0], ["camara", 0],
  ] as const
).map(([driverId, points], index) => ({
  position: index + 1,
  driverId,
  name: driverNameById[driverId] ?? FINAL_2026_EXTRA_NAMES[driverId] ?? driverId,
  points,
}));

const FINAL_2026_CONSTRUCTORS: ConstructorStanding[] = (
  [
    ["mercedes", 736], ["ferrari", 545], ["red_bull", 485], ["mclaren", 484], ["rb", 116], ["alpine", 89],
    ["haas", 32], ["audi", 29], ["williams", 16], ["aston_martin", 7], ["cadillac", 0],
  ] as const
).map(([teamId, points], index) => ({ position: index + 1, teamId, name: TEAM_SHORT[teamId], points }));

/** Vrai si Jolpica renvoie moins que le classement final 2026 connu. */
function isBehindFinal2026(season: string, round: number, count: number) {
  return count === 0 || (season === "2026" && round < FINAL_2026_ROUNDS);
}

export async function getDriverStandings(): Promise<{ season: string; round: number; drivers: DriverStanding[] }> {
  const final2026 = { season: "2026", round: FINAL_2026_ROUNDS, drivers: FINAL_2026_DRIVERS };
  try {
    const data = await fetchJolpica<DriverStandingsData>("current/driverstandings.json");
    const list = data.StandingsTable.StandingsLists[0];
    const drivers = (list?.DriverStandings ?? []).map((s, index) => ({
      position: Number(s.position ?? index + 1),
      driverId: siteDriverId(s.Driver.driverId),
      name: driverName(s.Driver),
      points: Number(s.points),
    }));
    const season = data.StandingsTable.season;
    const round = Number(list?.round ?? 0);
    return isBehindFinal2026(season, round, drivers.length) ? final2026 : { season, round, drivers };
  } catch (error) {
    console.error(error);
    return final2026;
  }
}

export async function getConstructorStandings(): Promise<ConstructorStanding[]> {
  try {
    const data = await fetchJolpica<ConstructorStandingsData>("current/constructorstandings.json");
    const list = data.StandingsTable.StandingsLists[0];
    const constructors = (list?.ConstructorStandings ?? []).map((s, index) => ({
      position: Number(s.position ?? index + 1),
      teamId: s.Constructor.constructorId,
      name: teamName(s.Constructor),
      points: Number(s.points),
    }));
    const behind = isBehindFinal2026(data.StandingsTable.season, Number(list?.round ?? 0), constructors.length);
    return behind ? FINAL_2026_CONSTRUCTORS : constructors;
  } catch (error) {
    console.error(error);
    return FINAL_2026_CONSTRUCTORS;
  }
}

/** Les deux classements, ou null si Jolpica ne répond pas (la page se rabat alors sur le navigateur). */
export async function getStandings(): Promise<{ drivers: DriverStanding[]; constructors: ConstructorStanding[] } | null> {
  try {
    const [{ drivers }, constructors] = await Promise.all([getDriverStandings(), getConstructorStandings()]);
    return { drivers, constructors };
  } catch (error) {
    console.error(error);
    return null;
  }
}
