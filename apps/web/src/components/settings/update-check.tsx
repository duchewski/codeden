import { useMutation, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, RotateCcw } from "lucide-react";
import { canUpdate } from "@/components/shell/update-banner";
import { Button } from "@/components/ui/button";
import { useClient } from "@/lib/api";
import { updatesKey, useUpdateActions, useUpdates } from "@/lib/updates";
import { useTranslation } from "@/stores/locale";

/**
 * About (§16): the running version against the latest on npm with "Check now" and "Update
 * now", the side-by-side installed versions, and "Roll back to the previous version".
 */
export function UpdateCheck() {
  const client = useClient();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { data } = useUpdates();
  const actions = useUpdateActions();
  const refresh = useMutation({
    mutationFn: () => client.getUpdates({ refresh: true }),
    onSuccess: (status) => queryClient.setQueryData(updatesKey, status),
  });
  if (!data) return null;
  const busy = data.state === "installing" || data.state === "restarting";
  let text: string;
  if (!data.enabled) text = t("settings.updates.check.disabled");
  else if (data.state === "installing")
    text = t("settings.updates.check.installing", { version: data.target ?? "" });
  else if (data.state === "restarting")
    text = t("settings.updates.check.restarting", { version: data.target ?? "" });
  else if (data.state === "installed")
    text = t("settings.updates.check.installed", { version: data.target ?? "" });
  else if (data.updateAvailable)
    text = t("settings.updates.check.available", { version: data.latest ?? "" });
  else if (data.error) text = t("settings.updates.check.checkError", { error: data.error });
  else if (data.latest) text = t("settings.updates.check.latest");
  else text = t("settings.updates.check.notChecked");
  const rollbackLabel = data.rollbackTo
    ? t("settings.updates.check.rollbackTo", { version: data.rollbackTo })
    : t("settings.updates.check.rollbackPrevious");
  const showInstall = data.updateAvailable && canUpdate(data) && data.state === "idle";

  return (
    <div className="mt-2 space-y-1.5 text-2xs" data-testid="update-check">
      <div className="flex flex-wrap items-center gap-2">
        <span className={data.updateAvailable ? "text-status-waiting" : "text-muted-foreground"}>
          {text}
        </span>
        {/* One group, so on a narrow card the buttons wrap together under the text. */}
        {(showInstall || data.enabled) && (
          <div className="flex flex-wrap items-center gap-2">
            {showInstall && (
              <Button size="xs" onClick={() => actions.install.mutate()} disabled={busy}>
                {t("common.updateNow")}
              </Button>
            )}
            {data.enabled && (
              <Button
                size="xs"
                variant="ghost"
                onClick={() => refresh.mutate()}
                disabled={refresh.isPending}
              >
                <RefreshCw className={refresh.isPending ? "animate-spin" : undefined} />{" "}
                {t("settings.updates.check.checkNow")}
              </Button>
            )}
          </div>
        )}
      </div>
      {data.source === "source" ? (
        <p className="text-muted-foreground">
          {t("settings.updates.check.sourceHelp", {
            command: "git pull && pnpm install && pnpm build",
          })}
        </p>
      ) : (
        data.installed.length > 0 && (
          <p className="text-muted-foreground" data-testid="installed-versions">
            {t("settings.updates.check.installedLabel")}
            {data.installed
              .map(
                (v) =>
                  `${v.version}${v.current ? t("settings.updates.check.currentSuffix") : ""}${v.valid ? "" : t("settings.updates.check.brokenSuffix")}`,
              )
              .join(", ")}
          </p>
        )
      )}
      {data.state === "failed" && data.installError && (
        <p className="text-status-failed">
          {t("settings.updates.check.lastFailed")}
          {data.installError}
        </p>
      )}
      {data.warning && <p className="text-status-failed">{data.warning}</p>}
      {data.canRollback && (
        <Button
          size="xs"
          variant="outline"
          disabled={busy || actions.rollback.isPending}
          onClick={() => actions.rollback.mutate()}
        >
          <RotateCcw /> {rollbackLabel}
        </Button>
      )}
      {actions.rollback.error && (
        <p className="text-status-failed">{actions.rollback.error.message}</p>
      )}
    </div>
  );
}
