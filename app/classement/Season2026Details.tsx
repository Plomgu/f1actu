import Link from "next/link";

import { driverPages } from "../pilotes/driver-data";
import { teamPages } from "../ecuries/team-data";
import { drivers2026, SEASON_2026_ROUNDS, teams2026 } from "../lib/season-2026";

const driverSlugById = Object.fromEntries(Object.values(driverPages).map((d) => [d.standingsId, d.slug]));
const teamSlugById = Object.fromEntries(Object.values(teamPages).map((t) => [t.standingsId, t.slug]));

const th = "px-2 py-2 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400";
const td = "px-2 py-2 text-[12.5px] tabular-nums text-gray-700";

function gap(points: number, leader: number) {
  return points === leader ? "—" : `-${leader - points}`;
}

/**
 * Détail de la saison 2026 : tableaux complets (écarts, victoires, podiums,
 * poles) rendus dans le HTML, pour les lecteurs comme pour les moteurs de recherche.
 */
export default function Season2026Details() {
  const leader = drivers2026[0];
  const leaderTeam = teams2026[0];

  return (
    <section className="rounded-3xl border border-gray-100 bg-white/90 p-4 sm:p-5 shadow-lg">
      <h2 className="text-base font-bold leading-tight text-gray-900">Saison 2026 : le classement final en détail</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Kimi Antonelli est champion du monde 2026 avec {leader.points} points, {leader.wins} victoires et {leader.poles} pole
        positions en {SEASON_2026_ROUNDS} Grands Prix, {leader.points - drivers2026[1].points} points devant Max Verstappen. À 20 ans,
        l&apos;Italien devient le plus jeune champion de l&apos;histoire. Mercedes remporte le titre des constructeurs avec{" "}
        {leaderTeam.points} points et {leaderTeam.wins} victoires. Red Bull prend la 3e place pour un point devant McLaren,
        après la pénalité de Lando Norris lors de la finale à Abou Dhabi.{" "}
        <Link
          href="/articles/saison-2026-en-chiffres-antonelli-mercedes"
          className="font-semibold underline decoration-gray-300 underline-offset-2 hover:text-[#C41230]"
        >
          La saison 2026 en 10 chiffres
        </Link>
      </p>

      <h3 className="mt-5 text-sm font-bold text-gray-900">Championnat pilotes 2026</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className={th}>Pos.</th>
              <th className={th}>Pilote</th>
              <th className={th}>Écurie</th>
              <th className={`${th} text-right`}>Points</th>
              <th className={`${th} text-right`}>Écart</th>
              <th className={`${th} text-right`} title="Victoires">V</th>
              <th className={`${th} text-right`}>Podiums</th>
              <th className={`${th} text-right`}>Poles</th>
            </tr>
          </thead>
          <tbody>
            {drivers2026.map((d) => {
              const slug = driverSlugById[d.driverId];
              return (
                <tr key={d.driverId} className="border-b border-gray-50 last:border-0">
                  <td className={`${td} font-bold text-gray-400`}>{d.position}</td>
                  <td className={`${td} font-semibold text-gray-900`}>
                    {slug ? <Link href={`/pilotes/${slug}`} className="hover:text-[#C41230]">{d.name}</Link> : d.name}
                  </td>
                  <td className={td}>{d.team}</td>
                  <td className={`${td} text-right font-bold text-gray-900`}>{d.points}</td>
                  <td className={`${td} text-right text-gray-400`}>{gap(d.points, leader.points)}</td>
                  <td className={`${td} text-right`}>{d.wins}</td>
                  <td className={`${td} text-right`}>{d.podiums}</td>
                  <td className={`${td} text-right`}>{d.poles}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3 className="mt-6 text-sm font-bold text-gray-900">Championnat constructeurs 2026</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse">
          <thead>
            <tr className="border-b border-gray-100">
              <th className={th}>Pos.</th>
              <th className={th}>Écurie</th>
              <th className={`${th} text-right`}>Points</th>
              <th className={`${th} text-right`}>Écart</th>
              <th className={`${th} text-right`} title="Victoires">V</th>
              <th className={`${th} text-right`}>Podiums</th>
              <th className={`${th} text-right`}>Poles</th>
            </tr>
          </thead>
          <tbody>
            {teams2026.map((t) => {
              const slug = teamSlugById[t.teamId];
              return (
                <tr key={t.teamId} className="border-b border-gray-50 last:border-0">
                  <td className={`${td} font-bold text-gray-400`}>{t.position}</td>
                  <td className={`${td} font-semibold text-gray-900`}>
                    {slug ? <Link href={`/ecuries/${slug}`} className="hover:text-[#C41230]">{t.name}</Link> : t.name}
                  </td>
                  <td className={`${td} text-right font-bold text-gray-900`}>{t.points}</td>
                  <td className={`${td} text-right text-gray-400`}>{gap(t.points, leaderTeam.points)}</td>
                  <td className={`${td} text-right`}>{t.wins}</td>
                  <td className={`${td} text-right`}>{t.podiums}</td>
                  <td className={`${td} text-right`}>{t.poles}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-gray-400">
        V : victoires. Podiums et poles en Grand Prix, hors courses sprint. Sources : formula1.com, Wikipédia.
      </p>
    </section>
  );
}
