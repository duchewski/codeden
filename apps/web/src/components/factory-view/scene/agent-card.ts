import { AREA_LABEL } from "@/components/factory/meta";
import { type Locale, t, useLocaleStore } from "@/stores/locale";
import type { AgentRole, AgentStatus, AgentStep, BlockedOn, SceneAgent } from "./agents";

/**
 * Labels resolve at call time, never at module load: LanguagePicker can change the locale without
 * a page reload. Capturing `useLocaleStore.getState().locale` in a module-level constant would freeze
 * every label at the language that happened to be active on first import. React callers pass the
 * locale from `useTranslation()` (which also subscribes them to changes); non-React helpers can omit
 * it and read the store at call time.
 */
const currentLocale = (): Locale => useLocaleStore.getState().locale;

/**
 * What an agent's card says about it on hover or keyboard focus (#264): its role, the item
 * with its issue and PR number, the step, provider and model, the latest progress line, the time
 * in this step and a plain status. Pure, so each role's and step's card is unit-tested; the
 * component only lays it out. The same facts name the agent's button for screen readers.
 */

export function ROLE_LABEL(locale: Locale = currentLocale()): Record<AgentRole, string> {
  return {
    builder: t("factory.agents.builder", locale),
    reviewer: t("factory.agents.reviewer", locale),
    rebaser: "Rebaser",
    integrator: "Integrator",
    scout: "Scout",
    area: "Area reviewer",
    pm: "Project manager",
  };
}

export function STEP_LABEL(locale: Locale = currentLocale()): Record<AgentStep, string> {
  return {
    reproducing: "Reproducing",
    analyzing: "Analyzing",
    implementing: "Implementing",
    revising: "Revising",
    reviewing: "Reviewing",
    rebasing: "Rebasing",
    merging: "Merging",
    watching_ci: t("factory.view.spray.watchingCi", locale),
  };
}

export function STATUS_LABEL(locale: Locale = currentLocale()): Record<AgentStatus, string> {
  return {
    working: "Working",
    thinking: "Thinking",
    approval: t("factory.view.spray.waitingApproval", locale),
    blocked: "Blocked",
    done: t("factory.meta.step.done", locale),
    idle: "Idle",
  };
}

function blockedLabel(locale: Locale = currentLocale()): Record<BlockedOn, string> {
  return {
    ci: "waits for CI",
    conflicts: t("factory.view.spray.mergeConflicts", locale),
    agent: t("factory.view.spray.freeAgent", locale),
    turn: t("factory.view.spray.itsTurn", locale),
    person: t("factory.view.spray.needsPerson", locale),
    failed: t("factory.view.spray.sessionFailed", locale),
    cut_off: t("factory.view.spray.sessionCut", locale),
  };
}

export interface AgentCardModel {
  role: string;
  /** "#142 · PR #57", or null for agents without an item. */
  refs: string | null;
  /** The item's title, or null. */
  title: string | null;
  step: string;
  /** "Claude Code · opus", or "No session yet". */
  model: string;
  progress: string | null;
  /** Time in this step ("12 min"), or null when unknown. */
  inStep: string | null;
  status: string;
  statusKind: AgentStatus;
}

/** A step's length in a few characters: "under a minute", "12 min", "2 h 5 min", "3 days". */
export function stepTime(ms: number): string {
  const min = Math.floor(ms / 60_000);
  if (min < 1) return "under a minute";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return min % 60 ? `${h} h ${min % 60} min` : `${h} h`;
  const d = Math.floor(h / 24);
  return d === 1 ? "1 day" : `${d} days`;
}

function stepOf(a: SceneAgent, locale: Locale): string {
  if (!a.step) return a.activity ?? "—";
  const queued = a.step === "merging" ? a.card?.pr?.queuePosition : null;
  const label = STEP_LABEL(locale)[a.step];
  return queued ? `${label} (number ${queued} in line)` : label;
}

export function agentCard(
  a: SceneAgent,
  now: number,
  locale: Locale = currentLocale(),
): AgentCardModel {
  const w = a.card?.item;
  const pr = a.card?.pr?.pr ?? w?.pr ?? w?.ownedPr ?? null;
  const refs = w
    ? [w.issue ? `#${w.issue.number}` : null, pr ? `PR #${pr.number}` : null]
        .filter(Boolean)
        .join(" · ") || null
    : null;
  const since = a.since ? Date.parse(a.since) : Number.NaN;
  return {
    role:
      a.role === "area" && a.area
        ? `${ROLE_LABEL(locale).area} · ${AREA_LABEL(locale)[a.area]}`
        : ROLE_LABEL(locale)[a.role],
    refs,
    title: w?.title ?? null,
    step: stepOf(a, locale),
    model:
      [a.provider, a.model].filter(Boolean).join(" · ") ||
      t("factory.view.spray.noSession", locale),
    progress: a.progress,
    inStep: Number.isNaN(since) ? null : stepTime(Math.max(0, now - since)),
    status:
      a.status === "blocked" && a.blockedOn
        ? `${STATUS_LABEL(locale).blocked}: ${blockedLabel(locale)[a.blockedOn]}`
        : STATUS_LABEL(locale)[a.status],
    statusKind: a.status,
  };
}

/** The card in one line, for the agent's button: "Builder, #142 · PR #57 Fix the flake, …". */
export function agentLabel(card: AgentCardModel): string {
  const what = [card.refs, card.title].filter(Boolean).join(" ");
  return [card.role, what || null, card.step, card.status].filter(Boolean).join(", ");
}
