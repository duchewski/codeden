import { isActiveSession, type Project, type Session } from "@codeden/contracts";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useProjectActions } from "@/lib/project-actions";
import { showsProject } from "@/lib/project-pages";
import { canStop } from "@/lib/session-availability";
import { useTranslation } from "@/stores/locale";

/**
 * Confirms archiving a project (§13), opened from its row menu. A project with sessions that
 * are working or about to (`ACTIVE_SESSION_STATUSES`: created, queued, starting, running or
 * waiting) can't be archived: they would carry on, or start, out of sight, so they are stopped
 * first. The server refuses the same (`project_has_active_sessions`) and its answer is shown
 * when it knows of one this list doesn't have. After archiving, a page of the project gives
 * way to the home page.
 */
export function ArchiveProjectDialog({
  project,
  sessions,
  open,
  onOpenChange,
}: {
  project: Project;
  /** The project's sessions, as the sidebar has them. */
  sessions: Session[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const actions = useProjectActions();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [busy, setBusy] = useState(false);
  const active = sessions.filter(isActiveSession);
  const working = active.length;
  // Stop is offered for a running or waiting session only; one that hasn't started is archived.
  const notStarted = active.some((s) => !canStop(s));
  // Split out the path so it keeps its monospace, wrapping span in the description.
  const [descriptionBeforePath, descriptionAfterPath] = t("shell.archive.description").split(
    "{path}",
  );

  async function archive() {
    setBusy(true);
    const onProject = showsProject(pathname, project.id, sessions);
    const done = await actions.archive(project);
    setBusy(false);
    if (!done) return;
    onOpenChange(false);
    if (onProject) void navigate({ to: "/" });
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("shell.archive.title", { name: project.name })}</AlertDialogTitle>
          <AlertDialogDescription>
            {descriptionBeforePath}
            <span className="font-mono break-all">{project.path}</span>
            {descriptionAfterPath}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {working > 0 && (
          <p className="text-sm text-status-waiting" role="status">
            {working === 1
              ? t("shell.archive.oneWorking")
              : t("shell.archive.manyWorking", { count: working })}
            {notStarted && t("shell.archive.notStartedNote")}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={busy || working > 0}
            onClick={(event) => {
              // Stay open until the server has answered; a failure keeps the dialog.
              event.preventDefault();
              void archive();
            }}
          >
            {t("shell.projectMenu.archive")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
