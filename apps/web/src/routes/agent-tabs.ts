import { providersWith } from "@codeden/contracts";
import type { useTranslation } from "@/stores/locale";

/** The Agents page's tabs; apart from the page so the router can check `?tab=` without it. */
export type AgentTab = "memory" | "skills" | "subagents" | "mcp" | "hooks";

type AgentTabDef = { id: AgentTab; labelKey: string };

/** The tabs on offer; Hooks only when some provider's native config has hooks. */
const TAB_DEFS: AgentTabDef[] = [
  { id: "memory", labelKey: "agents.tabs.memory" },
  { id: "skills", labelKey: "agents.tabs.skills" },
  { id: "subagents", labelKey: "agents.tabs.subagents" },
  { id: "mcp", labelKey: "agents.tabs.mcp" },
  ...(providersWith("hooks").length > 0
    ? [{ id: "hooks" as const, labelKey: "agents.tabs.hooks" }]
    : []),
];

/** Tab ids for the router's `?tab=` validation, which needs no translated labels. */
export const AGENT_TABS = TAB_DEFS.map(({ id }) => ({ id }));

/** The tabs with translated labels, reactive to the current locale. */
export function agentTabs(t: ReturnType<typeof useTranslation>["t"]) {
  return TAB_DEFS.map(({ id, labelKey }) => ({ id, label: t(labelKey) }));
}
