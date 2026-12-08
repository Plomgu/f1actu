/**
 * Accès aux données F1 via Jolpica (https://api.jolpi.ca), le successeur
 * communautaire de l'API Ergast. Gratuit, sans clé, limité à 4 requêtes/s
 * et 500 requêtes/heure : les réponses sont donc mises en cache par Next.
 */
import { driverPages } from "../pilotes/driver-data";
import { drivers2026, SEASON_2026_ROUNDS, teams2026 } from "./season-2026";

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
 * Classement final 2026 (voir season-2026.ts). Il sert tant que Jolpica ne
 * fournit pas mieux : API bloquée (défi Cloudflare, HTTP 403), classement
 * 2026 incomplet, ou saison 2027 pas encore commencée.
 */
const FINAL_2026_DRIVERS: DriverStanding[] = drivers2026.map(({ position, driverId, name, points }) => ({
  position,
  driverId,
  name: driverNameById[driverId] ?? name,
  points,
}));

const FINAL_2026_CONSTRUCTORS: ConstructorStanding[] = teams2026.map(({ position, teamId, points }) => ({
  position,
  teamId,
  name: TEAM_SHORT[teamId],
  points,
}));

/** Vrai si Jolpica renvoie moins que le classement final 2026 connu. */
function isBehindFinal2026(season: string, round: number, count: number) {
  return count === 0 || (season === "2026" && round < SEASON_2026_ROUNDS);
}

export async function getDriverStandings(): Promise<{ season: string; round: number; drivers: DriverStanding[] }> {
  const final2026 = { season: "2026", round: SEASON_2026_ROUNDS, drivers: FINAL_2026_DRIVERS };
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
