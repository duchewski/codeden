import type { Project, Role, SettingsPatch, TokenSaverLevel } from "@codeden/contracts";
import { useClient } from "@/lib/api";
import { useSnapshotData } from "@/lib/queries";
import { useTranslation } from "@/stores/locale";
import { Segmented, SettingRow, SettingsSection, useSettings } from "./settings-ui";

const INHERIT = "inherit";
const LEVELS: { value: TokenSaverLevel; key: string }[] = [
  { value: "off", key: "common.off" },
  { value: "lite", key: "settings.tokenSaver.level.lite" },
  { value: "full", key: "settings.tokenSaver.level.full" },
  { value: "ultra", key: "settings.tokenSaver.level.ultra" },
];
const ROLES: { role: Role; key: string }[] = [
  { role: "orchestrator", key: "providers.roles.orchestrator.label" },
  { role: "pm", key: "providers.roles.pm.label" },
  { role: "agent", key: "providers.roles.agent.label" },
];

/** Providers whose system prompt holds for the whole conversation (`capabilities.systemPrompt`). */
function useCoveredProviders(): string {
  const providers = useSnapshotData((s) => s.runner.providers, []);
  const { t } = useTranslation();
  const names = providers.filter((p) => p.capabilities.systemPrompt).map((p) => p.displayName);
  return names.length > 0 ? names.join(", ") : t("settings.tokenSaver.noneLoaded");
}

/** Settings > General: the token saver's global level and per-role defaults (#602). */
export function TokenSaverSettingsSection() {
  const { settings, update } = useSettings();
  const covered = useCoveredProviders();
  const { t } = useTranslation();
  const ts = settings.tokenSaver;
  const levels = LEVELS.map(({ value, key }) => ({ value, label: t(key) }));
  return (
    <SettingsSection
      title={t("tokenSaver.title")}
      description={t("settings.tokenSaver.description", { providers: covered })}
    >
      <SettingRow label={t("tokenSaver.defaultLevel")} stacked>
        <Segmented<TokenSaverLevel>
          value={ts.default}
          onChange={(level) => update({ tokenSaver: { default: level } })}
          options={levels}
        />
      </SettingRow>
      {ROLES.map(({ role, key }) => (
        <SettingRow key={role} label={t(key)} stacked>
          <Segmented<TokenSaverLevel | typeof INHERIT>
            value={ts.roles[role] ?? INHERIT}
            onChange={(v) =>
              update({ tokenSaver: { roles: { [role]: v === INHERIT ? null : v } } })
            }
            options={[{ value: INHERIT, label: t("common.default") }, ...levels]}
          />
        </SettingRow>
      ))}
    </SettingsSection>
  );
}

/** Project page > Settings: this project's token saver level, or the global one (#602). */
export function ProjectTokenSaverRow({ project }: { project: Project }) {
  const client = useClient();
  const { t } = useTranslation();
  const level = useSnapshotData(
    (s) => s.settings.tokenSaver.projects[project.id]?.level,
    undefined,
  );
  const levels = LEVELS.map(({ value, key }) => ({ value, label: t(key) }));
  const set = (v: TokenSaverLevel | typeof INHERIT) =>
    void client.updateSettings({
      tokenSaver: { projects: { [project.id]: v === INHERIT ? null : { level: v } } },
    } as SettingsPatch);
  return (
    <SettingRow label={t("tokenSaver.title")} help={t("tokenSaver.defaultHelp")} stacked>
      <Segmented<TokenSaverLevel | typeof INHERIT>
        value={level ?? INHERIT}
        onChange={set}
        options={[{ value: INHERIT, label: t("common.default") }, ...levels]}
      />
    </SettingRow>
  );
}
