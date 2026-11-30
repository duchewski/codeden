import type { InstallSource, UpdateMode } from "@codeden/contracts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdates } from "@/lib/updates";
import { t, useTranslation } from "@/stores/locale";
import { SettingRow, useSettings } from "./settings-ui";

const NPM_HELP: Record<UpdateMode, string> = {
  off: "settings.updates.npmHelp.off",
  notify: "settings.updates.npmHelp.notify",
  auto: "settings.updates.npmHelp.auto",
};

const DESKTOP_HELP: Record<UpdateMode, string> = {
  off: "settings.updates.desktopHelp.off",
  notify: "settings.updates.desktopHelp.notify",
  auto: "settings.updates.desktopHelp.auto",
};

/** Help text for where this install gets its updates from. */
export function updateModeHelp(
  mode: UpdateMode,
  source: InstallSource | undefined,
  translate: (key: string) => string = (key) => t(key),
): string {
  return translate((source === "desktop" ? DESKTOP_HELP : NPM_HELP)[mode]);
}

/** Settings > General > Updates (§16, §17): off, notify, or install automatically. */
export function UpdateModeSetting() {
  const { t } = useTranslation();
  const { settings, update } = useSettings();
  const { data } = useUpdates();
  const mode = settings.updates.mode;
  return (
    <SettingRow
      label={t("updates.mode")}
      help={updateModeHelp(mode, data?.source, (key) => t(key))}
    >
      <Select value={mode} onValueChange={(v) => update({ updates: { mode: v as UpdateMode } })}>
        <SelectTrigger size="sm" className="w-44" data-testid="update-mode">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="off">{t("updates.off")}</SelectItem>
          <SelectItem value="notify">{t("updates.notify")}</SelectItem>
          <SelectItem value="auto">{t("updates.auto")}</SelectItem>
        </SelectContent>
      </Select>
    </SettingRow>
  );
}
