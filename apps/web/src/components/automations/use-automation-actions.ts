import type {
  AutomationListItem,
  ConflictDecision,
  RunAutomationResponse,
  WorkSummary,
} from "@codeden/contracts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useClient } from "@/lib/api";
import { automationKeys, toastRunResult } from "@/lib/automations";
import { useTranslation } from "@/stores/locale";

const fail = (title: string) => (e: Error) => toast.error(title, { description: e.message });

/** A run-now that matched running work (§8.4), waiting for wait / skip / join / force. */
export interface RunConflict {
  automationId: string;
  name: string;
  workKey: string;
  existing: WorkSummary[];
}

/**
 * Switches and schedule controls of one automation in a project (§10, §8.4): enable, pause,
 * resume, skip the next run, run now (with the conflict result) and cancel a queued run.
 * Views refetch through `automation.*` events; mutations also invalidate right away.
 */
export function useAutomationActions(projectId: string) {
  const client = useClient();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [conflict, setConflict] = useState<RunConflict | null>(null);
  const refresh = () => void queryClient.invalidateQueries({ queryKey: automationKeys.all });

  const toggle = useMutation({
    mutationFn: (v: { item: AutomationListItem; enabled: boolean }) =>
      client.automations.setEnabled(
        v.item.automation.id,
        v.enabled,
        v.item.automation.target.type === "all_projects" ? projectId : undefined,
      ),
    onSuccess: (_d, v) => {
      toast.success(
        v.enabled
          ? t("automationsMore.actions.toast.toggleOn", { name: v.item.automation.name })
          : t("automationsMore.actions.toast.toggleOff", { name: v.item.automation.name }),
      );
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.toggleFailed")),
  });

  const pause = useMutation({
    mutationFn: (v: { id: string; paused: boolean }) =>
      v.paused
        ? client.automations.pause(v.id, projectId)
        : client.automations.resume(v.id, projectId),
    onSuccess: (_d, v) => {
      toast.success(
        v.paused
          ? t("automationsMore.actions.toast.paused")
          : t("automationsMore.actions.toast.resumed"),
      );
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.scheduleFailed")),
  });

  const skipNext = useMutation({
    mutationFn: (id: string) => client.automations.skipNext(id, projectId),
    onSuccess: (skipped) => {
      toast.success(
        skipped
          ? t("automationsMore.actions.toast.skipped")
          : t("automationsMore.actions.toast.nothingToSkip"),
      );
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.skipFailed")),
  });

  const onRun = (res: RunAutomationResponse, item: { id: string; name: string }) => {
    if (res.status === "conflict") {
      setConflict({
        automationId: item.id,
        name: item.name,
        workKey: res.existing[0]?.workKey ?? "automation:run",
        existing: res.existing,
      });
      return;
    }
    setConflict(null);
    refresh();
    toastRunResult(
      res,
      (sessionId) => void navigate({ to: "/sessions/$sessionId", params: { sessionId } }),
    );
  };

  const run = useMutation({
    mutationFn: (v: { id: string; name: string; conflict?: ConflictDecision }) =>
      client.automations.run(v.id, { projectId, conflict: v.conflict }),
    onSuccess: (res, v) => onRun(res, v),
    onError: fail(t("automationsMore.actions.toast.runFailed")),
  });

  const cancelRun = useMutation({
    mutationFn: (runId: string) => client.automations.cancelRun(runId),
    onSuccess: () => {
      toast.success(t("automationsMore.actions.toast.cancelled"));
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.cancelFailed")),
  });

  const unskipNext = useMutation({
    mutationFn: (id: string) => client.automations.unskipNext(id, projectId),
    onSuccess: (next) => {
      toast.success(
        next
          ? t("automationsMore.actions.toast.unskipDone")
          : t("automationsMore.actions.toast.unskipNothing"),
      );
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.unskipFailed")),
  });

  const clearOverride = useMutation({
    mutationFn: (id: string) => client.automations.clearOverride(id, projectId),
    onSuccess: () => {
      toast.success(t("automationsMore.actions.toast.overrideCleared"));
      refresh();
    },
    onError: fail(t("automationsMore.actions.toast.overrideFailed")),
  });

  return {
    toggle,
    pause,
    skipNext,
    unskipNext,
    clearOverride,
    run,
    cancelRun,
    conflict,
    setConflict,
  };
}
