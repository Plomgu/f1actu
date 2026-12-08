/**
 * Bilan final de la saison 2026 (23 Grands Prix), relevé le 8 décembre 2026.
 *
 * - Points et classements : formula1.com, après la pénalité de Lando Norris
 *   à Abou Dhabi (Red Bull 3e chez les constructeurs, McLaren 4e).
 * - Victoires et meilleurs tours : formula1.com.
 * - Pole positions et podiums : tableau des manches de Wikipédia, recoupé
 *   avec formula1.com (23 poles, 69 podiums au total).
 *
 * Ces données servent de référence tant que l'API Jolpica ne fournit pas
 * mieux, et alimentent les bilans des fiches pilotes et écuries.
 */

export const SEASON_2026_ROUNDS = 23;

export type SeasonSummary = { wins: number; podiums: number; poles: number; fastestLaps: number };

export type DriverSeason2026 = SeasonSummary & {
  position: number;
  /** Identifiant Jolpica / `standingsId` des fiches pilotes. */
  driverId: string;
  name: string;
  team: string;
  points: number;
};

export type TeamSeason2026 = SeasonSummary & {
  position: number;
  /** Identifiant Jolpica / `standingsId` des fiches écuries. */
  teamId: string;
  name: string;
  points: number;
};

type DriverRow = [string, string, string, number, number, number, number, number];

// [driverId, nom, écurie, points, victoires, podiums, poles, meilleurs tours]
const DRIVER_ROWS: DriverRow[] = [
  ["antonelli", "Kimi Antonelli", "Mercedes", 442, 10, 18, 7, 9],
  ["max_verstappen", "Max Verstappen", "Red Bull Racing", 341, 5, 14, 3, 3],
  ["russell", "George Russell", "Mercedes", 294, 3, 9, 6, 2],
  ["norris", "Lando Norris", "McLaren", 284, 3, 7, 4, 2],
  ["hamilton", "Lewis Hamilton", "Ferrari", 283, 1, 7, 1, 2],
  ["leclerc", "Charles Leclerc", "Ferrari", 262, 1, 6, 0, 4],
  ["piastri", "Oscar Piastri", "McLaren", 200, 0, 5, 0, 0],
  ["hadjar", "Isack Hadjar", "Red Bull Racing", 130, 0, 3, 1, 0],
  ["lawson", "Liam Lawson", "Racing Bulls", 91, 0, 0, 0, 1],
  ["gasly", "Pierre Gasly", "Alpine", 54, 0, 0, 1, 0],
  ["lindblad", "Arvid Lindblad", "Racing Bulls", 38, 0, 0, 0, 0],
  ["colapinto", "Franco Colapinto", "Alpine", 35, 0, 0, 0, 0],
  ["bearman", "Oliver Bearman", "Haas", 24, 0, 0, 0, 0],
  ["bortoleto", "Gabriel Bortoleto", "Audi", 15, 0, 0, 0, 0],
  ["hulkenberg", "Nico Hülkenberg", "Audi", 14, 0, 0, 0, 0],
  ["sainz", "Carlos Sainz", "Williams", 11, 0, 0, 0, 0],
  ["ocon", "Esteban Ocon", "Haas", 7, 0, 0, 0, 0],
  ["alonso", "Fernando Alonso", "Aston Martin", 7, 0, 0, 0, 0],
  ["albon", "Alexander Albon", "Williams", 5, 0, 0, 0, 0],
  ["tsunoda", "Yuki Tsunoda", "Racing Bulls", 1, 0, 0, 0, 0],
  ["hirakawa", "Ryo Hirakawa", "Haas", 1, 0, 0, 0, 0],
  ["stroll", "Lance Stroll", "Aston Martin", 0, 0, 0, 0, 0],
  ["bottas", "Valtteri Bottas", "Cadillac", 0, 0, 0, 0, 0],
  ["perez", "Sergio Pérez", "Cadillac", 0, 0, 0, 0, 0],
  ["camara", "Rafael Câmara", "Haas", 0, 0, 0, 0, 0],
];

type TeamRow = [string, string, number, number, number, number, number];

// [teamId, nom, points, victoires, podiums, poles, meilleurs tours]
const TEAM_ROWS: TeamRow[] = [
  ["mercedes", "Mercedes", 736, 13, 27, 13, 11],
  ["ferrari", "Ferrari", 545, 2, 13, 1, 6],
  ["red_bull", "Red Bull Racing", 485, 5, 17, 4, 3],
  ["mclaren", "McLaren", 484, 3, 12, 4, 2],
  ["rb", "Racing Bulls", 116, 0, 0, 0, 1],
  ["alpine", "Alpine", 89, 0, 0, 1, 0],
  ["haas", "Haas", 32, 0, 0, 0, 0],
  ["audi", "Audi", 29, 0, 0, 0, 0],
  ["williams", "Williams", 16, 0, 0, 0, 0],
  ["aston_martin", "Aston Martin", 7, 0, 0, 0, 0],
  ["cadillac", "Cadillac", 0, 0, 0, 0, 0],
];

export const drivers2026: DriverSeason2026[] = DRIVER_ROWS.map(
  ([driverId, name, team, points, wins, podiums, poles, fastestLaps], index) => ({
    position: index + 1, driverId, name, team, points, wins, podiums, poles, fastestLaps,
  }),
);

export const teams2026: TeamSeason2026[] = TEAM_ROWS.map(
  ([teamId, name, points, wins, podiums, poles, fastestLaps], index) => ({
    position: index + 1, teamId, name, points, wins, podiums, poles, fastestLaps,
  }),
);

export function driverSeason2026(driverId: string) {
  return drivers2026.find((d) => d.driverId === driverId);
}

export function teamSeason2026(teamId: string) {
  return teams2026.find((t) => t.teamId === teamId);
}

/** « 0 victoire », « 1 podium », « 3 pole positions »… */
function count(n: number, word: string) {
  return `${n} ${word}${n > 1 ? "s" : ""}`;
}

export function ordinal(position: number) {
  return position === 1 ? "1er" : `${position}e`;
}

function record(s: SeasonSummary) {
  return `${count(s.wins, "victoire")}, ${count(s.podiums, "podium")} et ${count(s.poles, "pole position")}`;
}

/** Phrase de bilan affichée sur la fiche d'un pilote. */
export function driverSeasonSentence(d: DriverSeason2026, name: string) {
  const rank = d.position === 1 ? "champion du monde" : `${ordinal(d.position)} du championnat`;
  return `${name} termine la saison 2026 ${rank} avec ${count(d.points, "point")}, au volant d'une ${d.team}. Son bilan en ${SEASON_2026_ROUNDS} Grands Prix : ${record(d)}.`;
}

/** Phrase de bilan affichée sur la fiche d'une écurie. */
export function teamSeasonSentence(t: TeamSeason2026, name: string) {
  const rank = t.position === 1 ? "championne du monde des constructeurs" : `${ordinal(t.position)} du championnat des constructeurs`;
  return `${name} termine la saison 2026 ${rank} avec ${count(t.points, "point")}. Son bilan en ${SEASON_2026_ROUNDS} Grands Prix : ${record(t)}.`;
}
