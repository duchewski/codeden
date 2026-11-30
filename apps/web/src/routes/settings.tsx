import { CODEDEN_VERSION } from "@codeden/contracts";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AppWindow,
  Bell,
  Bot,
  Cpu,
  GitPullRequest,
  ImageIcon,
  Info,
  Keyboard,
  type LucideIcon,
  Mic,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  AutonomySettings,
  GeneralSettings,
  ProviderSettings,
  UtilitySettings,
} from "@/components/settings/sections-core";
import { DesktopSettings } from "@/components/settings/sections-desktop";
import { GithubSettings } from "@/components/settings/sections-github";
import { ImageSettings } from "@/components/settings/sections-images";
import { NotificationSettings } from "@/components/settings/sections-media";
import { NetworkSettings } from "@/components/settings/sections-network";
import { VoiceSettings } from "@/components/settings/sections-voice";
import { SettingsSection } from "@/components/settings/settings-ui";
import { UpdateCheck } from "@/components/settings/update-check";
import { Logo } from "@/components/shell/logo";
import { ShortcutList } from "@/components/shell/shortcuts";
import { isMockMode } from "@/lib/api";
import { platform } from "@/lib/platform";
import { useSnapshot } from "@/lib/queries";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/stores/locale";
import { PageHeader } from "./page-header";

function About() {
  // The server's version (the web bundle's constant may be older after a relabelled build).
  const version = useSnapshot().data?.serverVersion ?? CODEDEN_VERSION;
  const { t } = useTranslation();
  return (
    <SettingsSection title={t("about.section.title")}>
      {/* A narrow card (a phone, a squeezed column): the logo above the text, which keeps the width. */}
      <div className="@container">
        <div className="flex flex-col items-start gap-3 p-5 @[30rem]:flex-row @[30rem]:items-center @[30rem]:gap-4">
          <Logo className="size-10 @[30rem]:size-12" />
          <div className="min-w-0">
            <div className="text-[15px] font-semibold">
              CodeDen{" "}
              <span className="font-mono text-xs font-normal text-muted-foreground">
                v{version}
              </span>
            </div>
            <p className="mt-0.5 text-[13px] text-muted-foreground">{t("about.description")}</p>
            <UpdateCheck />
            {isMockMode && (
              <p className="mt-1 text-2xs text-status-waiting">{t("about.mock_mode")}</p>
            )}
          </div>
        </div>
      </div>
    </SettingsSection>
  );
}

type Section = { id: string; label: string; icon: LucideIcon; render: () => ReactNode };

/** Section labels are translation keys, resolved at render time so they follow the locale. */
function sections(t: (key: string) => string): Section[] {
  return [
    {
      id: "general",
      label: t("settingsNav.general"),
      icon: Settings2,
      render: () => <GeneralSettings />,
    },
    {
      id: "providers",
      label: t("settingsNav.providers"),
      icon: Bot,
      render: () => <ProviderSettings />,
    },
    {
      id: "autonomy",
      label: t("settingsNav.autonomy"),
      icon: ShieldCheck,
      render: () => <AutonomySettings />,
    },
    {
      id: "github",
      label: t("settingsNav.github"),
      icon: GitPullRequest,
      render: () => <GithubSettings />,
    },
    { id: "voice", label: t("settingsNav.voice"), icon: Mic, render: () => <VoiceSettings /> },
    {
      id: "images",
      label: t("settingsNav.images"),
      icon: ImageIcon,
      render: () => <ImageSettings />,
    },
    {
      id: "utility",
      label: t("settingsNav.utility"),
      icon: Cpu,
      render: () => <UtilitySettings />,
    },
    {
      id: "notifications",
      label: t("settingsNav.notifications"),
      icon: Bell,
      render: () => <NotificationSettings />,
    },
    {
      id: "network",
      label: t("settingsNav.network"),
      icon: Smartphone,
      render: () => <NetworkSettings />,
    },
    ...(platform.capabilities.osIntegration
      ? [
          {
            id: "desktop",
            label: t("settingsNav.desktop"),
            icon: AppWindow,
            render: () => <DesktopSettings />,
          },
        ]
      : []),
    {
      id: "shortcuts",
      label: t("settingsNav.shortcuts"),
      icon: Keyboard,
      render: () => <ShortcutList />,
    },
    { id: "about", label: t("settingsNav.about"), icon: Info, render: () => <About /> },
  ];
}

/** Settings with a left section nav. */
export function SettingsPage({ section }: { section: string }) {
  const { t } = useTranslation();
  const sectionsList = sections(t);
  const active = sectionsList.find((s) => s.id === section) ?? sectionsList[0];
  const navigate = useNavigate();
  return (
    <>
      <PageHeader icon={<Settings2 />} title={t("settingsNav.page_title")} meta={active?.label} />
      {/* Phones: a section picker instead of the side nav. */}
      <div className="shrink-0 border-b border-border px-4 py-2 md:hidden">
        <select
          aria-label={t("settingsNav.section_picker_aria")}
          className="h-10 w-full rounded-lg border border-border bg-background px-3 text-[13px]"
          value={active?.id}
          onChange={(e) =>
            void navigate({ to: "/settings/$section", params: { section: e.target.value } })
          }
          data-testid="settings-section-picker"
        >
          {sectionsList.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex min-h-0 flex-1">
        <nav className="hidden w-56 shrink-0 space-y-0.5 border-r border-border p-3 md:block">
          {sectionsList.map((s) => (
            <Link
              key={s.id}
              to="/settings/$section"
              params={{ section: s.id }}
              className={cn(
                "flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground pointer-coarse:h-10",
                s.id === active?.id && "bg-accent text-foreground",
              )}
            >
              <s.icon className={cn("size-4", s.id === active?.id && "text-primary")} />
              {s.label}
            </Link>
          ))}
          <div className="my-2 h-px bg-border" />
          <Link
            to="/agents"
            className="flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-muted-foreground hover:bg-accent/60 hover:text-foreground"
          >
            <SlidersHorizontal className="size-4" /> {t("settingsNav.agent_configuration")}
          </Link>
          <Link
            to="/setup"
            className="flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-muted-foreground hover:bg-accent/60 hover:text-foreground"
          >
            <Sparkles className="size-4" /> {t("settingsNav.first_run_setup")}
          </Link>
        </nav>
        <div className="min-h-0 flex-1 overflow-y-auto scroll-thin">
          <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-8 sm:py-8">
            {active?.render()}
          </div>
        </div>
      </div>
    </>
  );
}
