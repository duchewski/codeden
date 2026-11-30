import type { AutomationEventName, AutomationTrigger } from "@codeden/contracts";
import { CalendarClock, Hand, Zap } from "lucide-react";
import { useId } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/stores/locale";
import { Field } from "./form-bits";
import { EVENT_LABEL } from "./meta";
import { SchedulePicker } from "./schedule-picker";

type EventTrigger = Extract<AutomationTrigger, { type: "event" }>;
type Filter = NonNullable<EventTrigger["filter"]>;

const list = (v: string[] | undefined) => (v ?? []).join(", ");
const parseList = (s: string) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

/** Which filters make sense for an event (labels for issues, branches for PRs, ...). */
function filtersFor(event: AutomationEventName): (keyof Filter)[] {
  if (event.startsWith("issue.")) return ["labels", "authors"];
  if (event.startsWith("pr.")) return ["branches", "authors", "labels"];
  return [];
}

function EventFields({
  trigger,
  onChange,
  disabled,
}: {
  trigger: EventTrigger;
  onChange: (t: AutomationTrigger) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const { t, locale } = useTranslation();
  const eventLabel = EVENT_LABEL(locale);
  const filterHelp: Record<keyof Filter, string> = {
    labels: t("automationsMore.trigger.filter.labels"),
    branches: t("automationsMore.trigger.filter.branches"),
    authors: t("automationsMore.trigger.filter.authors"),
  };
  const setFilter = (key: keyof Filter, value: string) => {
    const next: Filter = { ...trigger.filter, [key]: parseList(value) };
    if (next[key]?.length === 0) delete next[key];
    onChange({ ...trigger, filter: Object.keys(next).length ? next : undefined });
  };
  return (
    <div className="space-y-3">
      <Field label={t("automationsMore.trigger.whenLabel")}>
        <Select
          value={trigger.event}
          disabled={disabled}
          onValueChange={(event) =>
            onChange({ type: "event", event: event as AutomationEventName, filter: trigger.filter })
          }
        >
          <SelectTrigger className="w-80" aria-label={t("automationsMore.trigger.eventAria")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(eventLabel) as AutomationEventName[]).map((e) => (
              <SelectItem key={e} value={e}>
                {t("automationsMore.meta.whenPrefix")}
                {eventLabel[e].charAt(0).toLowerCase()}
                {eventLabel[e].slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      {filtersFor(trigger.event).map((key) => (
        <Field
          key={key}
          label={t("automationsMore.trigger.filterLabel", { key })}
          htmlFor={`${id}-${key}`}
          help={filterHelp[key]}
        >
          <Input
            id={`${id}-${key}`}
            defaultValue={list(trigger.filter?.[key])}
            disabled={disabled}
            placeholder={t("automationsMore.trigger.anyCommaSeparated")}
            onBlur={(e) => setFilter(key, e.target.value)}
            className="text-[13px]"
          />
        </Field>
      ))}
    </div>
  );
}

/**
 * When an automation runs (§10): on a schedule (human choices, a plain-English summary and the
 * next runs), when something happens (an event, in plain words), or only when run by hand.
 */
export function TriggerEditor({
  trigger,
  onChange,
  disabled,
  projectTimezone,
  allowCron = true,
}: {
  trigger: AutomationTrigger;
  onChange: (t: AutomationTrigger) => void;
  disabled?: boolean;
  projectTimezone: string;
  /** Triage runs on issue events only. */
  allowCron?: boolean;
}) {
  const { t } = useTranslation();
  const KINDS: {
    id: AutomationTrigger["type"];
    label: string;
    help: string;
    icon: typeof CalendarClock;
  }[] = [
    {
      id: "cron",
      label: t("automationsMore.trigger.kind.cron"),
      help: t("automationsMore.trigger.kind.cronHelp"),
      icon: CalendarClock,
    },
    {
      id: "event",
      label: t("automationsMore.trigger.kind.event"),
      help: t("automationsMore.trigger.kind.eventHelp"),
      icon: Zap,
    },
    {
      id: "manual",
      label: t("automationsMore.trigger.kind.manual"),
      help: t("automationsMore.trigger.kind.manualHelp"),
      icon: Hand,
    },
  ];
  const switchTo = (type: AutomationTrigger["type"]) => {
    if (type === trigger.type) return;
    if (type === "cron") onChange({ type: "cron", expression: "0 9 * * 1-5" });
    else if (type === "event") onChange({ type: "event", event: "pr.checks_failed" });
    else onChange({ type: "manual" });
  };
  return (
    <div className="space-y-4">
      <fieldset className="grid gap-2 sm:grid-cols-3" aria-label={t("automations.form.when")}>
        {KINDS.filter((k) => allowCron || k.id !== "cron").map((k) => (
          <button
            key={k.id}
            type="button"
            aria-pressed={trigger.type === k.id}
            disabled={disabled}
            onClick={() => switchTo(k.id)}
            className={cn(
              "flex items-start gap-2.5 rounded-lg border border-border bg-surface px-3 py-2.5 text-left transition-colors hover:border-primary/40 disabled:pointer-events-none disabled:opacity-60",
              trigger.type === k.id && "border-primary/60 bg-primary/[0.06] ring-1 ring-primary/30",
            )}
          >
            <k.icon
              className={cn(
                "mt-0.5 size-4 shrink-0 text-muted-foreground",
                trigger.type === k.id && "text-primary",
              )}
            />
            <span className="min-w-0">
              <span className="block text-[13px] font-medium">{k.label}</span>
              <span className="block text-3xs text-muted-foreground">{k.help}</span>
            </span>
          </button>
        ))}
      </fieldset>
      {trigger.type === "cron" && (
        <SchedulePicker
          trigger={trigger}
          onChange={onChange}
          disabled={disabled}
          projectTimezone={projectTimezone}
        />
      )}
      {trigger.type === "event" && (
        <EventFields trigger={trigger} onChange={onChange} disabled={disabled} />
      )}
      {trigger.type === "manual" && (
        <p className="text-2xs text-muted-foreground">{t("automationsMore.trigger.manualHelp")}</p>
      )}
    </div>
  );
}
