import type {
  Automation,
  AutomationEventName,
  AutomationRun,
  AutomationRunStatus,
  AutomationTrigger,
  OverlapPolicy,
} from "@codeden/contracts";
import { describeCron } from "@/lib/cron";
import type { Tone } from "@/lib/format";
import { type Locale, t as translate, useLocaleStore } from "@/stores/locale";

/**
 * Labels resolve at call time, never at module load: LanguagePicker can change the locale without
 * a page reload. Capturing `useLocaleStore.getState().locale` in a module-level constant would freeze
 * every label at the language that happened to be active on first import. React callers pass the
 * locale from `useTranslation()` (which also subscribes them to changes); non-React helpers can omit
 * it and read the store at call time.
 */
const currentLocale = (): Locale => useLocaleStore.getState().locale;

/** Plain names of the events an automation can react to (§10), read after "When". */
export function EVENT_LABEL(locale: Locale = currentLocale()): Record<AutomationEventName, string> {
  return {
    "session.finished": translate("automationsMore.meta.event.sessionFinished", locale),
    "session.failed": translate("automationsMore.meta.event.sessionFailed", locale),
    "session.needs_input": translate("automationsMore.meta.event.sessionNeedsInput", locale),
    "pr.opened": translate("automationsMore.meta.event.prOpened", locale),
    "pr.merged": translate("automationsMore.meta.event.prMerged", locale),
    "pr.checks_failed": translate("automationsMore.meta.event.prChecksFailed", locale),
    "pr.review_requested": translate("automationsMore.meta.event.prReviewRequested", locale),
    "issue.opened": translate("automationsMore.meta.event.issueOpened", locale),
    "issue.labeled": translate("automationsMore.meta.event.issueLabeled", locale),
    "issue.commented": translate("automationsMore.meta.event.issueCommented", locale),
  };
}

/** A `{{placeholder}}` the prompt can use, with what it becomes. */
export interface Placeholder {
  token: string;
  label: string;
}

/** Placeholders a trigger fills: always the project and date, plus the event's fields. */
export function placeholdersFor(
  t: AutomationTrigger,
  locale: Locale = currentLocale(),
): { group: string; items: Placeholder[] }[] {
  const always: Placeholder[] = [
    {
      token: "{{project.name}}",
      label: translate("automationsMore.meta.placeholder.projectName", locale),
    },
    { token: "{{date}}", label: translate("automationsMore.meta.placeholder.todayDate", locale) },
    { token: "{{time}}", label: translate("automationsMore.meta.placeholder.runTime", locale) },
  ];
  const issue: Placeholder[] = [
    {
      token: "{{issue.number}}",
      label: translate("automationsMore.meta.placeholder.issueNumber", locale),
    },
    {
      token: "{{issue.title}}",
      label: translate("automationsMore.meta.placeholder.issueTitle", locale),
    },
    {
      token: "{{issue.url}}",
      label: translate("automationsMore.meta.placeholder.issueLink", locale),
    },
    {
      token: "{{issue.author}}",
      label: translate("automationsMore.meta.placeholder.issueAuthor", locale),
    },
    {
      token: "{{issue.labels}}",
      label: translate("automationsMore.meta.placeholder.issueLabels", locale),
    },
    {
      token: "{{issue.body}}",
      label: translate("automationsMore.meta.placeholder.issueText", locale),
    },
  ];
  const comment: Placeholder[] = [
    {
      token: "{{comment.author}}",
      label: translate("automationsMore.meta.placeholder.commentAuthor", locale),
    },
    {
      token: "{{comment.body}}",
      label: translate("automationsMore.meta.placeholder.commentText", locale),
    },
    {
      token: "{{comment.url}}",
      label: translate("automationsMore.meta.placeholder.commentLink", locale),
    },
  ];
  const pr: Placeholder[] = [
    {
      token: "{{pr.number}}",
      label: translate("automationsMore.meta.placeholder.prNumber", locale),
    },
    { token: "{{pr.title}}", label: translate("automationsMore.meta.placeholder.prTitle", locale) },
    { token: "{{pr.url}}", label: translate("automationsMore.meta.placeholder.prLink", locale) },
    {
      token: "{{pr.branch}}",
      label: translate("automationsMore.meta.placeholder.prBranch", locale),
    },
    {
      token: "{{pr.base}}",
      label: translate("automationsMore.meta.placeholder.prBaseBranch", locale),
    },
    {
      token: "{{pr.failedChecks}}",
      label: translate("automationsMore.meta.placeholder.failedChecks", locale),
    },
    {
      token: "{{pr.reviewers}}",
      label: translate("automationsMore.meta.placeholder.requestedReviewers", locale),
    },
  ];
  const session: Placeholder[] = [
    {
      token: "{{session.id}}",
      label: translate("automationsMore.meta.placeholder.sessionId", locale),
    },
    {
      token: "{{session.purpose}}",
      label: translate("automationsMore.meta.placeholder.sessionPurpose", locale),
    },
    {
      token: "{{session.workKey}}",
      label: translate("automationsMore.meta.placeholder.sessionWorkKey", locale),
    },
    {
      token: "{{session.summary}}",
      label: translate("automationsMore.meta.placeholder.sessionSummary", locale),
    },
    {
      token: "{{session.outcome}}",
      label: translate("automationsMore.meta.placeholder.sessionOutcome", locale),
    },
  ];

  const groups = [
    {
      group: translate("automations.meta.placeholderGroup.always", locale),
      items: always,
    },
  ];
  if (t.type !== "event") return groups;
  if (t.event.startsWith("issue."))
    groups.push({
      group: translate("automations.meta.placeholderGroup.issue", locale),
      items: issue,
    });
  if (t.event === "issue.commented")
    groups.push({
      group: translate("automations.meta.placeholderGroup.comment", locale),
      items: comment,
    });
  if (t.event.startsWith("pr."))
    groups.push({
      group: translate("automations.meta.placeholderGroup.pullRequest", locale),
      items: pr,
    });
  if (t.event.startsWith("session."))
    groups.push({
      group: translate("automations.meta.placeholderGroup.session", locale),
      items: session,
    });
  return groups;
}

/** "Every Monday at 03:00", "When a pull request is opened", "Only when you run it". */
export function describeTrigger(t: AutomationTrigger, locale: Locale = currentLocale()): string {
  if (t.type === "manual") return translate("automations.meta.trigger.manual", locale);
  if (t.type === "event")
    return `${translate("automationsMore.meta.whenPrefix", locale)}${EVENT_LABEL(locale)[t.event].toLowerCase()}`;
  return describeCron(t.expression);
}

export function ACTION_LABEL(
  locale: Locale = currentLocale(),
): Record<Automation["action"]["type"], string> {
  return {
    start_session: translate("automations.meta.action.agent", locale),
    message_pm: translate("automations.meta.action.pm", locale),
    triage: translate("automations.meta.action.triage", locale),
  };
}

export function OVERLAP_LABEL(locale: Locale = currentLocale()): Record<OverlapPolicy, string> {
  return {
    "skip-if-running": translate("automations.meta.overlap.skip", locale),
    queue: translate("automations.meta.overlap.queue", locale),
    "run-anyway": translate("automations.meta.overlap.run", locale),
  };
}

export function OVERLAP_HELP(locale: Locale = currentLocale()): Record<OverlapPolicy, string> {
  return {
    "skip-if-running": translate("automationsMore.meta.overlapHelp.skipIfRunning", locale),
    queue: translate("automationsMore.meta.overlapHelp.queue", locale),
    "run-anyway": translate("automationsMore.meta.overlapHelp.runAnyway", locale),
  };
}

export function SOURCE_LABEL(
  locale: Locale = currentLocale(),
): Record<Automation["source"], string> {
  return {
    builtin: translate("automationsMore.meta.source.builtin", locale),
    global_file: translate("automationsMore.meta.source.fromFile", locale),
    project_file: translate("automationsMore.meta.source.fromFile", locale),
    database: "CodeDen",
  };
}

export function RUN_STATUS(
  locale: Locale = currentLocale(),
): Record<AutomationRunStatus, { label: string; tone: Tone }> {
  return {
    queued: { label: translate("automations.meta.runStatus.queued", locale), tone: "idle" },
    running: { label: translate("automations.meta.runStatus.running", locale), tone: "running" },
    completed: {
      label: translate("automationsMore.meta.runStatus.completed", locale),
      tone: "done",
    },
    failed: { label: translate("automations.meta.runStatus.failed", locale), tone: "failed" },
    skipped: { label: translate("automations.meta.runStatus.skipped", locale), tone: "waiting" },
    cancelled: { label: translate("automations.meta.runStatus.cancelled", locale), tone: "idle" },
  };
}

export function SKIP_REASON(
  locale: Locale = currentLocale(),
): Record<NonNullable<AutomationRun["skipReason"]>, string> {
  return {
    overlap: translate("automationsMore.meta.skipReason.overlap", locale),
    concurrency: translate("automationsMore.meta.skipReason.concurrency", locale),
    quiet_hours: translate("automationsMore.meta.skipReason.quietHours", locale),
    daily_cap: translate("automationsMore.meta.skipReason.dailyCap", locale),
    disabled: translate("automationsMore.meta.skipReason.disabled", locale),
    skipped_by_pm: translate("automationsMore.meta.skipReason.skippedByPm", locale),
    conflict_skip: translate("automationsMore.meta.skipReason.conflictSkip", locale),
    factory_intake: translate("automationsMore.meta.skipReason.factoryIntake", locale),
  };
}

export function TRIGGERED_BY(
  locale: Locale = currentLocale(),
): Record<AutomationRun["triggeredBy"], string> {
  return {
    cron: translate("automationsMore.meta.triggeredBy.cron", locale),
    event: translate("automationsMore.meta.triggeredBy.event", locale),
    manual: translate("automationsMore.meta.triggeredBy.manual", locale),
    catch_up: translate("automationsMore.meta.triggeredBy.catchUp", locale),
  };
}

/** Session-run actions with provider settings (the others run in the PM's chat). */
export function isSessionAction(
  a: Automation["action"],
): a is Extract<Automation["action"], { type: "start_session" }> {
  return a.type === "start_session";
}
