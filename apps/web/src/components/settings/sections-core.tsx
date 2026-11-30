import type { Role } from "@codeden/contracts";
import { ProviderMark } from "@/components/common/bits";
import { NumberField } from "@/components/common/number-field";
import { PickerFooterChoice } from "@/components/composer/model-picker/footer";
import { providerAvailability } from "@/components/composer/model-picker/logic";
import { ModelPicker } from "@/components/composer/model-picker/model-picker";
import { KillSwitchButton } from "@/components/factory/kill-switch";
import { AUTONOMY } from "@/components/thread/autonomy";
import { Switch } from "@/components/ui/switch";
import { useSetupStatus, useSnapshotData } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/stores/locale";
import { type ThemePreference, useThemeStore } from "@/stores/theme";
import { AgentEnvironmentSettings } from "./agent-environment";
import { CustomModelSettings } from "./custom-models";
import { LanguagePicker } from "./language-picker";
import { ModelVisibilitySettings } from "./model-visibility";
import { ProviderHistorySettings } from "./provider-history";
import { Segmented, SettingRow, SettingsSection, useSettings } from "./settings-ui";
import { TokenSaverSettingsSection } from "./token-saver";
import { UpdateModeSetting } from "./update-mode";

export function GeneralSettings() {
  const { settings, update } = useSettings();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  const { t } = useTranslation();
  return (
    <>
      <SettingsSection title={t("settings.section.language")}>
        <LanguagePicker />
      </SettingsSection>
      <SettingsSection title={t("settings.section.appearance")}>
        <SettingRow label={t("general.theme")} help={t("theme.help")}>
          <Segmented<ThemePreference>
            value={preference}
            onChange={(v) => {
              setPreference(v);
              update({ appearance: { theme: v } });
            }}
            options={[
              { value: "dark", label: t("theme.dark") },
              { value: "light", label: t("theme.light") },
              { value: "system", label: t("theme.system") },
            ]}
          />
        </SettingRow>
      </SettingsSection>
      <SettingsSection
        title={t("settings.section.followups")}
        description={t("followups.show_help")}
      >
        <SettingRow label={t("general.show_followups")}>
          <Switch
            checked={settings.followups.enabled}
            onCheckedChange={(v) => update({ followups: { enabled: v } })}
          />
        </SettingRow>
        <SettingRow label={t("general.send_on_click")} help={t("general.send_on_click_help")}>
          <Switch
            checked={settings.followups.sendOnClick}
            onCheckedChange={(v) => update({ followups: { sendOnClick: v } })}
          />
        </SettingRow>
      </SettingsSection>
      <SettingsSection
        title={t("settings.section.agent_sessions")}
        description={t("agent_sessions.help")}
      >
        <SettingRow label={t("general.pr_feedback")} help={t("settings.general.prFeedbackHelp")}>
          <Switch
            checked={settings.sessions.prFeedback}
            onCheckedChange={(v) => update({ sessions: { prFeedback: v } })}
          />
        </SettingRow>
        <SettingRow label={t("general.retry_failures")} help={t("settings.general.retryHelp")}>
          <Switch
            checked={settings.sessions.autoRetry}
            onCheckedChange={(v) => update({ sessions: { autoRetry: v } })}
          />
        </SettingRow>
      </SettingsSection>
      <TokenSaverSettingsSection />
      <AgentEnvironmentSettings />
      <SettingsSection title={t("settings.section.background_work")}>
        <SettingRow label={t("general.automations")} help={t("general.automations_help")}>
          <Switch
            checked={settings.automations.enabled}
            onCheckedChange={(v) => update({ automations: { enabled: v } })}
          />
        </SettingRow>
        <SettingRow
          label={t("general.kill_switch")}
          help={
            settings.factory.killSwitch ? t("general.kill_switch_on") : t("general.kill_switch_off")
          }
        >
          <KillSwitchButton scope="global" on={settings.factory.killSwitch} size="xs" />
        </SettingRow>
        <UpdateModeSetting />
      </SettingsSection>
      <SettingsSection title={t("settings.section.worktrees")} description={t("worktrees.help")}>
        <SettingRow label={t("general.clean_worktrees")} help={t("general.clean_worktrees_help")}>
          <Switch
            checked={settings.worktrees.cleanup}
            onCheckedChange={(v) => update({ worktrees: { cleanup: v } })}
          />
        </SettingRow>
        <SettingRow label={t("general.inactive_for")} help={t("general.inactive_help")}>
          <div className="flex items-baseline gap-2 text-xs text-muted-foreground">
            <NumberField
              min={1}
              max={365}
              aria-label={t("settings.general.daysAria")}
              disabled={!settings.worktrees.cleanup}
              value={settings.worktrees.afterDays}
              onChange={(afterDays) => update({ worktrees: { afterDays } })}
              wrapperClassName="w-20"
              className="h-8 text-xs"
            />
            {t("general.days")}
          </div>
        </SettingRow>
      </SettingsSection>
    </>
  );
}

export function ProviderSettings() {
  const { settings, update } = useSettings();
  const { t } = useTranslation();
  const providers = useSnapshotData((s) => s.runner.providers, []);
  // The same checks as the setup checklist, so the two screens never disagree.
  const checks = useSetupStatus({ staleTime: 60_000 }).data?.checks;
  const roles: { role: Role; label: string; help: string }[] = [
    {
      role: "orchestrator",
      label: t("providers.roles.orchestrator.label"),
      help: t("providers.roles.orchestrator.help"),
    },
    {
      role: "pm",
      label: t("providers.roles.pm.label"),
      help: t("providers.roles.pm.help"),
    },
    {
      role: "agent",
      label: t("providers.roles.agent.label"),
      help: t("providers.roles.agent.help"),
    },
  ];
  return (
    <>
      <SettingsSection
        title={t("providers.installed.title")}
        description={t("providers.installed.description")}
      >
        {providers.map((p) => {
          const availability = providerAvailability(p.id, checks);
          return (
            <SettingRow
              key={p.id}
              label={p.displayName}
              help={
                availability.ready
                  ? t("providers.installed.summary", {
                      models: String(p.models.length),
                      capabilities: String(
                        Object.entries(p.capabilities).filter(([, v]) => v).length,
                      ),
                    })
                  : (availability.detail ?? undefined)
              }
            >
              <div className="flex items-center gap-2">
                <ProviderMark provider={p.id} className="size-5" />
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-2xs",
                    availability.ready
                      ? "bg-status-done/12 text-status-done"
                      : "bg-status-waiting/12 text-status-waiting",
                  )}
                >
                  {availability.ready ? t("providers.installed.ready") : availability.reason}
                </span>
              </div>
            </SettingRow>
          );
        })}
      </SettingsSection>
      <SettingsSection
        title={t("providers.defaults.title")}
        description={t("providers.defaults.description")}
      >
        {roles.map(({ role, label, help }) => {
          const current = settings.providers[role];
          const auto = current.provider === "auto";
          return (
            <SettingRow key={role} label={label} help={help}>
              <div className="rounded-lg border border-border px-1 py-0.5">
                <ModelPicker
                  providers={providers}
                  align="end"
                  placeholder={t("providers.defaults.auto_placeholder")}
                  value={
                    auto
                      ? null
                      : { provider: current.provider, model: current.model, effort: current.effort }
                  }
                  onChange={(next) => update({ providers: { [role]: next } })}
                  footer={(close) => (
                    <PickerFooterChoice
                      active={auto}
                      onClick={() => {
                        update({
                          providers: { [role]: { provider: "auto", model: null, effort: null } },
                        });
                        close();
                      }}
                    >
                      {t("providers.defaults.auto_footer")}
                    </PickerFooterChoice>
                  )}
                />
              </div>
            </SettingRow>
          );
        })}
        <SettingRow label={t("providers.auto_switch.label")} help={t("providers.auto_switch.help")}>
          <Switch
            checked={settings.providers.autoSwitchOnLimit}
            onCheckedChange={(v) => update({ providers: { autoSwitchOnLimit: v } })}
          />
        </SettingRow>
      </SettingsSection>
      <ModelVisibilitySettings />
      <CustomModelSettings />
      <ProviderHistorySettings />
    </>
  );
}

export function AutonomySettings() {
  const { settings, update } = useSettings();
  const { t } = useTranslation();
  return (
    <SettingsSection
      title={t("autonomy.default_permissions.title")}
      description={t("autonomy.default_permissions.description")}
    >
      <div className="grid gap-2 p-3">
        {(Object.keys(AUTONOMY) as (keyof typeof AUTONOMY)[]).map((level) => {
          const a = AUTONOMY[level];
          const active = settings.autonomy.default === level;
          return (
            <button
              key={level}
              type="button"
              onClick={() => update({ autonomy: { default: level } })}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors",
                active ? "border-primary/50 bg-primary/[0.06]" : "border-border hover:bg-accent/40",
              )}
            >
              <a.icon className={cn("mt-0.5 size-4", a.tone)} />
              <span>
                <span className="block text-[13.5px] font-medium">
                  {t(`autonomy.level.${level}`)}
                  {level === "auto" && (
                    <span className="ml-2 text-2xs font-normal text-muted-foreground">
                      {t("autonomy.default_permissions.recommended")}
                    </span>
                  )}
                </span>
                <span className="block text-2xs text-muted-foreground">
                  {t(`autonomy.description.${level}`)}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <SettingRow label={t("autonomy.risky_actions.label")} help={t("autonomy.risky_actions.help")}>
        <span className="text-2xs text-muted-foreground">
          {t("autonomy.risky_actions.always_ask")}
        </span>
      </SettingRow>
    </SettingsSection>
  );
}

export function UtilitySettings() {
  const { settings, update } = useSettings();
  const { t } = useTranslation();
  const providers = useSnapshotData((s) => s.runner.providers, []);
  const jobs = [
    ["followups", t("utility.jobs.followups.label"), t("utility.jobs.followups.help")],
    ["sessionTitles", t("utility.jobs.sessionTitles.label"), t("utility.jobs.sessionTitles.help")],
    [
      "noticeSummaries",
      t("utility.jobs.noticeSummaries.label"),
      t("utility.jobs.noticeSummaries.help"),
    ],
    [
      "handoffSummaries",
      t("utility.jobs.handoffSummaries.label"),
      t("utility.jobs.handoffSummaries.help"),
    ],
  ] as const;
  const utilityAuto = settings.utilityModel.provider === "auto";
  return (
    <SettingsSection
      title={t("utility.section.title")}
      description={t("utility.section.description")}
    >
      <SettingRow label={t("utility.model.label")}>
        <div className="rounded-lg border border-border px-1 py-0.5">
          <ModelPicker
            providers={providers}
            align="end"
            effort={false}
            placeholder={t("utility.model.auto_placeholder")}
            value={
              utilityAuto
                ? null
                : {
                    provider: settings.utilityModel.provider,
                    model: settings.utilityModel.model,
                    effort: null,
                  }
            }
            onChange={(next) =>
              update({ utilityModel: { provider: next.provider, model: next.model } })
            }
            footer={(close) => (
              <PickerFooterChoice
                active={utilityAuto}
                onClick={() => {
                  update({ utilityModel: { provider: "auto", model: null } });
                  close();
                }}
              >
                {t("utility.model.auto_footer")}
              </PickerFooterChoice>
            )}
          />
        </div>
      </SettingRow>
      {jobs.map(([key, label, help]) => (
        <SettingRow key={key} label={label} help={help}>
          <Switch
            checked={settings.utilityModel.jobs[key]}
            onCheckedChange={(v) => update({ utilityModel: { jobs: { [key]: v } } })}
          />
        </SettingRow>
      ))}
    </SettingsSection>
  );
}
