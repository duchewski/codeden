import type { FactoryStatus } from "@codeden/contracts";
import { compact, plural, usd } from "@/lib/format";
import { type Locale, t, useLocaleStore } from "@/stores/locale";

/**
 * Labels resolve at call time, never at module load: LanguagePicker can change the locale without
 * a page reload. Capturing `useLocaleStore.getState().locale` in a module-level constant would freeze
 * every label at the language that happened to be active on first import. React callers pass the
 * locale from `useTranslation()` (which also subscribes them to changes); non-React helpers can omit
 * it and read the store at call time.
 */
const currentLocale = (): Locale => useLocaleStore.getState().locale;

/**
 * The Factory view's stats strip: six figures, each with an optional small bar. Where the
 * factory panel shows the same figure (spend, merges, agents), it is the same number.
 */
export interface StatTile {
  id: "spend" | "merges" | "agents" | "prs" | "failures" | "median";
  label: string;
  value: string;
  /** A second line in smaller print. */
  detail?: string;
  /** A third line under the figure, for a breakdown over a longer window. */
  note?: string;
  /** A small bar: `value` of `max`; `warn` colours it as it fills up. */
  bar?: { value: number; max: number; warn: boolean };
  /** Draws the value in the failed colour. */
  alert?: boolean;
}

/** "45m", "5h 20m", "2.5d". */
export function shortDuration(ms: number): string {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 60) return `${Math.max(1, minutes)}m`;
  if (minutes < 48 * 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h}h ${m}m` : `${h}h`;
  }
  return `${(minutes / 1440).toFixed(1)}d`;
}

/** Pull requests the factory still holds: not merged and not replaced by a newer one. */
export function openPrs(f: FactoryStatus) {
  return f.pullRequests.filter((p) => p.state !== "merged" && p.state !== "superseded");
}

/**
 * How the merge queue merged over 7 days ("3 fast · 1 re-tested, 7 days"), so the user sees
 * whether fast merges pay off; undefined before any went either way.
 */
export function mergePathNote(stats: FactoryStatus["stats"]): string | undefined {
  if (stats.fastMerges7d + stats.retestedMerges7d === 0) return undefined;
  return `${stats.fastMerges7d} fast · ${stats.retestedMerges7d} re-tested, 7 days`;
}

export function viewStats(f: FactoryStatus, locale: Locale = currentLocale()): StatTile[] {
  const budgetUsd = f.limits.dailyBudget.usd;
  const budgetTokens = f.limits.dailyBudget.tokens;
  const open = openPrs(f);
  const queued = open.filter((p) => p.queuePosition !== null).length;
  const forYou = open.filter((p) => p.state === "waiting_for_you" || p.state === "stuck").length;
  const { stats } = f;
  const paths = mergePathNote(stats);
  return [
    {
      id: "spend",
      label: t("factory.view.stats.spendToday", locale),
      value: budgetUsd ? usd(f.spendToday.usd) : compact(f.spendToday.tokens),
      detail: budgetUsd
        ? `of ${usd(budgetUsd)}`
        : budgetTokens
          ? `of ${compact(budgetTokens)} tokens`
          : "no budget set",
      bar: {
        value: budgetUsd ? f.spendToday.usd : f.spendToday.tokens,
        max: budgetUsd ?? budgetTokens ?? 0,
        warn: true,
      },
    },
    f.limits.autoMerge
      ? {
          id: "merges",
          label: t("factory.view.stats.mergesToday", locale),
          value: String(f.mergesToday),
          detail: `of ${f.limits.maxMergesPerDay} a day`,
          bar: { value: f.mergesToday, max: f.limits.maxMergesPerDay, warn: false },
          ...(paths ? { note: paths } : {}),
        }
      : {
          id: "merges",
          label: t("factory.view.stats.mergesToday", locale),
          value: String(stats.mergedToday),
          detail: "auto-merge off",
          ...(paths ? { note: paths } : {}),
        },
    {
      id: "agents",
      label: t("factory.view.stats.agentsWorking", locale),
      value: String(f.activeSessions),
      detail: `of ${f.limits.maxConcurrentSessions}`,
      bar: { value: f.activeSessions, max: f.limits.maxConcurrentSessions, warn: false },
    },
    {
      id: "prs",
      label: t("factory.view.stats.openPrs", locale),
      value: String(open.length),
      detail: forYou > 0 ? `${forYou} for you` : queued > 0 ? `${queued} queued` : undefined,
    },
    {
      id: "failures",
      label: "Failed · reverted",
      value: `${stats.failedToday} · ${stats.revertedToday}`,
      detail: `today · ${f.consecutiveFailures} in a row`,
      alert: stats.failedToday + stats.revertedToday > 0,
      ...(stats.fastReverts7d > 0
        ? { note: `${plural(stats.fastReverts7d, "fast merge")} reverted, 7 days` }
        : {}),
    },
    {
      id: "median",
      label: "Issue to merge",
      value: stats.medianMergeMs7d === null ? "—" : shortDuration(stats.medianMergeMs7d),
      detail:
        stats.merged7d > 0
          ? `median of ${plural(stats.merged7d, "merge")}, 7 days`
          : "no merges in 7 days",
    },
  ];
}
