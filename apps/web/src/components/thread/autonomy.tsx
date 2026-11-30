import type { AutonomyLevel, ProviderInfo } from "@codeden/contracts";
import { Eye, type LucideIcon, ShieldAlert, ShieldCheck, ShieldOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { t as translate, useTranslation } from "@/stores/locale";

/**
 * The permission levels of an agent session (§11.2), from Read-only to Full, with one plain
 * line each. Stored as `autonomy`; shown everywhere as "Permissions".
 */
export const AUTONOMY: Record<
  AutonomyLevel,
  { label: string; short: string; description: string; icon: LucideIcon; tone: string }
> = {
  read_only: {
    label: translate("autonomy.level.read_only"),
    short: translate("autonomy.level.read_only"),
    description: translate("autonomy.description.read_only"),
    icon: Eye,
    tone: "text-chart-1",
  },
  supervised: {
    label: translate("autonomy.level.supervised"),
    short: translate("autonomy.level.supervised"),
    description: translate("autonomy.description.supervised"),
    icon: ShieldAlert,
    tone: "text-chart-2",
  },
  auto: {
    label: translate("autonomy.level.auto"),
    short: translate("autonomy.level.auto"),
    description: translate("autonomy.description.auto"),
    icon: ShieldCheck,
    tone: "text-status-done",
  },
  full: {
    label: translate("autonomy.level.full"),
    short: translate("autonomy.level.full"),
    description: translate("autonomy.description.full"),
    icon: ShieldOff,
    tone: "text-status-waiting",
  },
};

/** The ladder in order, least to most permissive. */
export const AUTONOMY_LEVELS: AutonomyLevel[] = ["read_only", "supervised", "auto", "full"];

/**
 * Whether a provider can run the `read_only` level (`capabilities.readOnly`). Unknown
 * providers (not connected) are treated as able to, the server checks again at start.
 */
export function supportsReadOnly(provider: ProviderInfo | undefined): boolean {
  return provider ? provider.capabilities.readOnly === true : true;
}

export function AutonomyBadge({ level, className }: { level: AutonomyLevel; className?: string }) {
  const { t } = useTranslation();
  const a = AUTONOMY[level];
  return (
    <span
      title={`${t("settings.section.autonomy")}: ${t(`autonomy.description.${level}`)}`}
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md border border-border/80 px-2 text-2xs text-muted-foreground",
        className,
      )}
    >
      <a.icon className={cn("size-3", a.tone)} />
      {t(`autonomy.level.${level}`)}
    </span>
  );
}
