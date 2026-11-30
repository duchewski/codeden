import type { RunnerConnectionStatus } from "@codeden/contracts";
import { t, useLocaleStore } from "@/stores/locale";

export type RunnerStatusTone = "done" | "waiting" | "failed";

/**
 * The sidebar's one-line connection status and its tooltip. While the server waits for a
 * runner it is starting, the line says so; a runner that crashed during start-up shows why in
 * the tooltip (the server puts the end of `logs/runner.log` in `lastError`).
 */
export function runnerStatusText(
  socket: string,
  runner: RunnerConnectionStatus | null,
): { tone: RunnerStatusTone; label: string; detail: string } {
  const locale = useLocaleStore.getState().locale;
  if (socket !== "open")
    return {
      tone: "failed",
      label: t("shell.status.connecting", locale),
      detail: t("shell.status.connecting", locale),
    };
  if (!runner)
    return {
      tone: "waiting",
      label: t("shell.status.runnerUnknown", locale),
      detail: t("shell.status.runnerUnknown", locale),
    };
  const providers = runner.providers.map((p) => p.displayName).join(", ");
  const note = runner.lastError ? `\n${runner.lastError}` : "";
  switch (runner.state) {
    case "connected":
      return {
        tone: "done",
        label: t("shell.status.ready", locale),
        detail: t("shell.status.readyDetail", locale, { providers, note }),
      };
    case "starting":
      return {
        tone: "waiting",
        label: t("shell.status.startingRunner", locale),
        detail: t("shell.status.startingRunnerDetail", locale, { note }),
      };
    default:
      return {
        tone: runner.lastError ? "failed" : "waiting",
        label: t("shell.status.runnerState", locale, { state: runner.state }),
        detail: t("shell.status.runnerStateDetail", locale, { state: runner.state, note }),
      };
  }
}
