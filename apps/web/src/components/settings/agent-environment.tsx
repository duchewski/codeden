import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useProjectActions } from "@/lib/project-actions";
import { useSnapshot } from "@/lib/queries";
import { useTranslation } from "@/stores/locale";
import { SettingRow, SettingsSection } from "./settings-ui";

/**
 * Settings > General: per project, whether agent sessions run with `CI=true` (§4.2,
 * `Project.agentCiEnv`). On by default; off when the project's own tools misbehave under CI.
 */
export function AgentEnvironmentSettings() {
  // Undefined until the snapshot loads, so "Add a project" never shows before it has (#400).
  const projects = useSnapshot().data?.projects;
  const { setAgentCiEnv } = useProjectActions();
  const { t } = useTranslation();
  return (
    <SettingsSection
      title={t("agentEnvironment.title")}
      description={t("agentEnvironment.description")}
    >
      {projects === undefined ? (
        <div
          className="px-4 py-3.5"
          role="status"
          aria-label={t("agentEnvironment.loadingProjects")}
        >
          <Skeleton className="h-4 w-1/3" />
        </div>
      ) : projects.length === 0 ? (
        <p className="px-4 py-3.5 text-2xs text-muted-foreground">
          {t("settings.agentEnvironment.empty")}
        </p>
      ) : (
        projects.map((project) => (
          <SettingRow
            key={project.id}
            label={project.name}
            help={
              project.agentCiEnv
                ? t("settings.agentEnvironment.helpOn")
                : t("settings.agentEnvironment.helpOff")
            }
          >
            <Switch
              aria-label={t("settings.agentEnvironment.aria", { project: project.name })}
              checked={project.agentCiEnv}
              onCheckedChange={(on) => void setAgentCiEnv(project, on)}
            />
          </SettingRow>
        ))
      )}
    </SettingsSection>
  );
}
