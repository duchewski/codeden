import { Bot, CircleDot, GitPullRequest, ListTodo, Workflow } from "lucide-react";
import { RoleChat } from "@/components/orchestration/role-chat";
import { useProject } from "@/lib/queries";
import { useTranslation } from "@/stores/locale";
import { SuggestionGrid } from "./home";

/** A project's PM chat (§8.1): triages, plans, starts and steers agent sessions. */
export function PmPage({ projectId }: { projectId: string }) {
  const project = useProject(projectId);
  const { t } = useTranslation();
  const suggestions = [
    { icon: ListTodo, text: t("shell.home.pmSuggestion1") },
    { icon: CircleDot, text: t("shell.home.pmSuggestion2") },
    { icon: GitPullRequest, text: t("shell.home.pmSuggestion3") },
    { icon: Workflow, text: t("shell.home.pmSuggestion4") },
  ];
  if (!project) return null;
  return (
    <RoleChat
      kind="pm"
      projectId={projectId}
      empty={(draftKey) => (
        <div className="relative flex flex-1 flex-col items-center justify-center px-6 py-10">
          <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
            <Bot className="size-6 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">{project.name} PM</h2>
          <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">
            {t("shell.home.pmDescription", { name: project.name })}
          </p>
          <SuggestionGrid draftKey={draftKey} items={suggestions} />
        </div>
      )}
    />
  );
}
