import type { InboxNotify } from "@codeden/contracts";
import { BellRing, Volume2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { chime } from "@/lib/attention/chime";
import { platform } from "@/lib/platform";
import { useTranslation } from "@/stores/locale";
import { SettingRow, SettingsSection, useSettings } from "./settings-ui";

export function NotificationSettings() {
  const { t } = useTranslation();
  const { settings, update } = useSettings();
  const [permission, setPermission] = useState(platform.notificationPermission());
  const categories = settings.notifications.categories;

  /** The inbox categories (`InboxItem.notify`) and what each covers. */
  const CATEGORIES: { id: InboxNotify; label: string; help: string }[] = [
    {
      id: "needs_you",
      label: t("notifications.categories.needs_you.label"),
      help: t("notifications.categories.needs_you.help"),
    },
    {
      id: "failure",
      label: t("notifications.categories.failure.label"),
      help: t("notifications.categories.failure.help"),
    },
    {
      id: "factory",
      label: t("notifications.categories.factory.label"),
      help: t("notifications.categories.factory.help"),
    },
    {
      id: "automation",
      label: t("notifications.categories.automation.label"),
      help: t("notifications.categories.automation.help"),
    },
  ];

  return (
    <SettingsSection
      title={t("notifications.section.title")}
      description={t("notifications.section.description")}
    >
      <SettingRow label={t("notifications.toasts.label")} help={t("notifications.toasts.help")}>
        <Switch
          checked={settings.notifications.toasts}
          onCheckedChange={(toasts) => update({ notifications: { toasts } })}
        />
      </SettingRow>
      <SettingRow
        label={t("notifications.categories.label")}
        help={t("notifications.categories.help")}
        stacked
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <div
              key={c.id}
              className="flex items-start justify-between gap-3 rounded-lg border border-border px-3 py-2.5"
            >
              <div className="min-w-0">
                <div className="text-[13px] font-medium">{c.label}</div>
                <div className="mt-0.5 text-2xs leading-relaxed text-muted-foreground">
                  {c.help}
                </div>
              </div>
              <Switch
                aria-label={c.label}
                checked={categories[c.id]}
                onCheckedChange={(on) =>
                  update({ notifications: { categories: { ...categories, [c.id]: on } } })
                }
              />
            </div>
          ))}
        </div>
      </SettingRow>
      <SettingRow label={t("notifications.sound.label")} help={t("notifications.sound.help")}>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              chime.unlock();
              chime.play();
            }}
          >
            <Volume2 /> {t("notifications.sound.test")}
          </Button>
          <Switch
            aria-label={t("notifications.sound.label")}
            checked={settings.notifications.sound}
            onCheckedChange={(sound) => update({ notifications: { sound } })}
          />
        </div>
      </SettingRow>
      <SettingRow
        label={
          platform.capabilities.osIntegration
            ? t("notifications.browser.label_system")
            : t("notifications.browser.label_browser")
        }
        help={
          permission === "denied"
            ? t("notifications.browser.blocked")
            : platform.capabilities.osIntegration
              ? t("notifications.browser.help_system")
              : t("notifications.browser.help_browser")
        }
      >
        <div className="flex items-center gap-2">
          {permission !== "granted" && permission !== "unsupported" && (
            <Button
              size="sm"
              variant="outline"
              onClick={async () => setPermission(await platform.requestNotificationPermission())}
            >
              <BellRing /> {t("notifications.browser.allow")}
            </Button>
          )}
          <Switch
            checked={settings.notifications.browser}
            disabled={permission === "unsupported"}
            onCheckedChange={(browser) => update({ notifications: { browser } })}
          />
        </div>
      </SettingRow>
      <SettingRow label={t("notifications.test.label")}>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            const description = t("notifications.test.toast_description");
            const title = t("notifications.test.toast_title");
            toast(title, { description });
            platform.notify(title, { body: description });
          }}
        >
          {t("notifications.test.button")}
        </Button>
      </SettingRow>
    </SettingsSection>
  );
}
