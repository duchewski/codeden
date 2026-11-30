import { useQuery } from "@tanstack/react-query";
import { Switch } from "@/components/ui/switch";
import { platform } from "@/lib/platform";
import { useTranslation } from "@/stores/locale";
import { SettingRow, SettingsSection, useSettings } from "./settings-ui";

/**
 * Settings > App (§17): OS integration offered by the desktop app. Shown only when the
 * platform has it (`capabilities.osIntegration`); the desktop app applies changes live.
 */
export function DesktopSettings() {
  const { t } = useTranslation();
  const { settings, update } = useSettings();
  const { data: loginSupported = false } = useQuery({
    queryKey: ["platform", "launch-at-login"],
    queryFn: () => platform.launchAtLoginSupported(),
    staleTime: Number.POSITIVE_INFINITY,
  });
  const desktop = settings.desktop;
  return (
    <SettingsSection
      title={t("desktop.section.title")}
      description={t("desktop.section.description")}
    >
      <SettingRow
        label={t("desktop.login.label")}
        help={loginSupported ? t("desktop.login.help") : t("desktop.login.unavailable")}
      >
        <Switch
          data-testid="launch-at-login"
          checked={desktop.launchAtLogin}
          disabled={!loginSupported}
          onCheckedChange={(launchAtLogin) => update({ desktop: { launchAtLogin } })}
        />
      </SettingRow>
      <SettingRow label={t("desktop.tray.label")} help={t("desktop.tray.help")}>
        <Switch
          checked={desktop.closeToTray}
          onCheckedChange={(closeToTray) => update({ desktop: { closeToTray } })}
        />
      </SettingRow>
      <SettingRow label={t("desktop.keep_awake.label")} help={t("desktop.keep_awake.help")}>
        <Switch
          checked={desktop.keepAwake}
          onCheckedChange={(keepAwake) => update({ desktop: { keepAwake } })}
        />
      </SettingRow>
      {platform.capabilities.nativeBrowser && (
        <SettingRow
          label={t("desktop.native_browser.label")}
          help={t("desktop.native_browser.help")}
        >
          <Switch
            data-testid="native-browser"
            checked={desktop.nativeBrowser}
            onCheckedChange={(nativeBrowser) => update({ desktop: { nativeBrowser } })}
          />
        </SettingRow>
      )}
    </SettingsSection>
  );
}
