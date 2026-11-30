import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, CircleAlert, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useClient } from "@/lib/api";
import { useSnapshotData } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/stores/locale";
import { SettingRow, SettingsSection } from "./settings-ui";

/** GitHub connection (§9): the `gh` login CodeDen reads at runtime, and which projects use it. */
export function GithubSettings() {
  const { t } = useTranslation();
  const client = useClient();
  const projects = useSnapshotData((s) => s.projects, []);
  const { data, isFetching, refetch, error } = useQuery({
    queryKey: ["github", "connection"],
    queryFn: () => client.github.connection(),
  });
  const connected = data?.connected ?? false;
  return (
    <SettingsSection
      title={t("github.section.title")}
      description={t("github.section.description")}
    >
      <SettingRow
        label={t("github.connection.label")}
        help={
          error
            ? error.message
            : connected
              ? t("github.connection.signed_in", {
                  login: data?.login ? t("settings.github.signedInAs", { login: data.login }) : "",
                  source:
                    data?.source === "keychain"
                      ? t("github.connection.source.keychain")
                      : t("github.connection.source.cli"),
                })
              : (data?.message ?? t("github.connection.checking"))
        }
      >
        <div className="flex items-center gap-2" data-testid="github-connection">
          <span
            className={cn(
              "inline-flex items-center gap-1 text-xs",
              connected ? "text-status-done" : "text-status-waiting",
            )}
          >
            {connected ? (
              <CheckCircle2 className="size-3.5" />
            ) : (
              <CircleAlert className="size-3.5" />
            )}
            {data
              ? connected
                ? t("github.connection.connected")
                : t("github.connection.not_connected")
              : t("common.loading")}
          </span>
          <Button size="sm" variant="outline" onClick={() => void refetch()} disabled={isFetching}>
            <RefreshCw className={cn(isFetching && "animate-spin")} />{" "}
            {t("github.connection.recheck")}
          </Button>
        </div>
      </SettingRow>
      {projects.map((p) => (
        <SettingRow
          key={p.id}
          label={p.name}
          help={
            p.kind === "github"
              ? `${p.github.owner}/${p.github.repo}`
              : t("github.projects.no_remote")
          }
        >
          <span className="text-2xs text-muted-foreground">
            {p.kind === "github"
              ? t("github.projects.issue_pr_flow")
              : t("github.projects.local_only")}
          </span>
        </SettingRow>
      ))}
    </SettingsSection>
  );
}
