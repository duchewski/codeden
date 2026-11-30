import type { AutomationListItem } from "@codeden/contracts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  Eraser,
  FileCode2,
  Pause,
  Play,
  RefreshCw,
  SkipForward,
  Trash2,
  Undo2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useClient } from "@/lib/api";
import { automationKeys, stateIn, switchValue } from "@/lib/automations";
import { formatAt } from "@/lib/cron";
import { until } from "@/lib/format";
import { useSnapshotData } from "@/lib/queries";
import { useTranslation } from "@/stores/locale";
import { SOURCE_LABEL } from "./meta";
import type { useAutomationActions } from "./use-automation-actions";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="min-w-0 text-right">{children}</span>
    </div>
  );
}

/**
 * The automation's switch and schedule in this project: why it is off, the next run with
 * skip-next, pause / resume, run now, and where its definition lives (§10, §8.4).
 */
export function ScheduleCard({
  item,
  projectId,
  actions,
}: {
  item: AutomationListItem;
  projectId: string;
  actions: ReturnType<typeof useAutomationActions>;
}) {
  const client = useClient();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { t, locale } = useTranslation();
  const globalOn = useSnapshotData((s) => s.settings.automations.enabled, false);
  const a = item.automation;
  const state = stateIn(item, projectId);
  const on = switchValue(item, projectId);
  const scheduled = a.trigger.type === "cron";
  const why = !on
    ? t("automationsMore.scheduleCard.whyOff")
    : !globalOn
      ? t("automationsMore.scheduleCard.whyGlobalOff")
      : state && !state.enabled
        ? t("automationsMore.scheduleCard.whyProjectOff")
        : state?.paused
          ? t("automationsMore.scheduleCard.whyPaused")
          : t("automationsMore.scheduleCard.whyOn");
  const reload = useMutation({
    mutationFn: () => client.automations.reload(),
    onSuccess: () => {
      toast.success(t("automationsMore.scheduleCard.toast.reloaded"));
      void queryClient.invalidateQueries({ queryKey: automationKeys.all });
    },
  });
  const remove = useMutation({
    mutationFn: () => client.automations.remove(a.id),
    onSuccess: () => {
      toast.success(t("automationsMore.scheduleCard.toast.deleted", { name: a.name }));
      void navigate({ to: "/projects/$projectId/automations", params: { projectId } });
    },
    onError: (e) =>
      toast.error(t("automationsMore.scheduleCard.toast.deleteFailed"), {
        description: e.message,
      }),
  });

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-card p-4"
      data-testid="schedule-card"
    >
      <div className="flex items-center gap-2.5">
        <Switch
          checked={on}
          onCheckedChange={(enabled) => actions.toggle.mutate({ item, enabled })}
          aria-label={t("automationsMore.scheduleCard.enableAria", { name: a.name })}
        />
        <span className="text-[13px] font-medium">
          {on ? t("automations.schedule.enabled") : t("automations.schedule.disabled")}
        </span>
        <span className="ml-auto text-3xs text-muted-foreground">{why}</span>
      </div>
      <div className="space-y-1.5 border-t border-border pt-3">
        {scheduled && (
          <Row label={t("automations.schedule.nextRun")}>
            {state?.nextRunAt ? (
              <span title={formatAt(state.nextRunAt)}>
                {until(state.nextRunAt)}
                {state.skipNextAt === state.nextRunAt && (
                  <span className="text-status-waiting">
                    {` ${t("automationsMore.scheduleCard.willSkip")}`}
                  </span>
                )}
              </span>
            ) : (
              <span className="text-muted-foreground">
                {t("automations.schedule.notScheduled")}
              </span>
            )}
          </Row>
        )}
        <Row label={t("automations.schedule.source")}>
          {SOURCE_LABEL(locale)[a.source]}
          {a.templateId && <span className="text-muted-foreground"> · {a.templateId}</span>}
        </Row>
        <Row label={t("automations.schedule.workKey")}>
          <code className="font-mono text-2xs">{a.workKey ?? `automation:${a.templateId}`}</code>
        </Row>
        <Row label={t("automations.schedule.appliesTo")}>
          {a.target.type === "project"
            ? t("automations.schedule.thisProject")
            : t("automations.schedule.allProjects")}
        </Row>
      </div>
      {item.path && (
        <div className="rounded-lg border border-border bg-surface px-3 py-2 text-2xs">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <FileCode2 className="size-3.5" /> {t("automations.schedule.fileNote")}
          </div>
          <code className="mt-1 block font-mono break-all">{item.path}</code>
          <Button
            size="xs"
            variant="outline"
            className="mt-2"
            onClick={() => reload.mutate()}
            disabled={reload.isPending}
          >
            <RefreshCw /> {t("automations.schedule.reload")}
          </Button>
        </div>
      )}
      <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
        <Button
          size="sm"
          onClick={() => actions.run.mutate({ id: a.id, name: a.name })}
          disabled={actions.run.isPending || a.action.type === "triage"}
        >
          <Play /> {t("automations.schedule.runNow")}
        </Button>
        {scheduled &&
          state?.enabled &&
          (state.nextRunAt && state.skipNextAt === state.nextRunAt ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => actions.unskipNext.mutate(a.id)}
              disabled={actions.unskipNext.isPending}
            >
              <Undo2 /> {t("automations.schedule.undoSkip")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={() => actions.skipNext.mutate(a.id)}
              disabled={!state.nextRunAt || actions.skipNext.isPending}
            >
              <SkipForward /> {t("automations.schedule.skipNext")}
            </Button>
          ))}
        {a.target.type === "all_projects" && state?.enabledOverride != null && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => actions.clearOverride.mutate(a.id)}
            disabled={actions.clearOverride.isPending}
            title={t("automationsMore.scheduleCard.clearOverrideTitle")}
          >
            <Eraser /> {t("automationsMore.scheduleCard.clearOverride")}
          </Button>
        )}
        {state?.enabled && a.trigger.type !== "manual" && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => actions.pause.mutate({ id: a.id, paused: !state.paused })}
          >
            {state.paused ? <Play /> : <Pause />}{" "}
            {state.paused ? t("automations.schedule.resume") : t("automations.schedule.pause")}
          </Button>
        )}
        {a.source === "database" && (
          <Button
            size="sm"
            variant="ghost"
            className="ml-auto text-muted-foreground hover:text-status-failed"
            aria-label={t("automationsMore.scheduleCard.deleteAria")}
            onClick={() => {
              if (window.confirm(t("automationsMore.scheduleCard.confirmDelete", { name: a.name })))
                remove.mutate();
            }}
          >
            <Trash2 />
          </Button>
        )}
      </div>
    </div>
  );
}
