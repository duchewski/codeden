import { LOCALE_NAMES, type Locale, useLocaleStore, useTranslation } from "@/stores/locale";
import { SettingRow, useSettings } from "./settings-ui";

/** Settings > Language picker component */
export function LanguagePicker() {
  const { update } = useSettings();
  const currentLocale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const { t } = useTranslation();

  const handleLocaleChange = (locale: Locale) => {
    setLocale(locale);
    update({ locale });
  };

  return (
    <SettingRow label={t("language.label")} help={t("language.help_text")}>
      <div className="flex items-center gap-2 rounded-lg border border-border bg-background/50 px-2.5 py-1">
        {Object.entries(LOCALE_NAMES).map(([locale, { name, flag }]) => (
          <button
            key={locale}
            type="button"
            onClick={() => handleLocaleChange(locale as Locale)}
            className="flex items-center gap-2 rounded-md px-2 py-0.5 text-sm transition-colors"
            aria-pressed={currentLocale === locale}
          >
            <span aria-hidden="true">{flag}</span>
            <span
              className={
                currentLocale === locale ? "font-medium text-foreground" : "text-muted-foreground"
              }
            >
              {name}
            </span>
          </button>
        ))}
      </div>
    </SettingRow>
  );
}
