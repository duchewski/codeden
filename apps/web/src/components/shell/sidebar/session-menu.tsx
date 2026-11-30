import {
  Archive,
  ArchiveRestore,
  ClipboardCopy,
  ExternalLink,
  FileDown,
  Link2,
  Pencil,
  Square,
} from "lucide-react";
import { MARKDOWN_HINT, type SessionActions } from "@/lib/session-actions";
import { t } from "@/stores/locale";
import type { RowMenuEntry } from "./row-menu";

type Translate = (key: string, values?: Record<string, string | number>) => string;

const english: Translate = (key, values) => t(key, "en", values);

/**
 * A session row's menu: open, rename, copy link, copy or download as Markdown, stop (while
 * working), archive or unarchive.
 */
export function sessionMenuEntries(
  actions: SessionActions,
  startRename: () => void,
  translate: Translate = english,
): RowMenuEntry[] {
  const entries: RowMenuEntry[] = [
    { label: translate("shell.sessionMenu.open"), icon: <ExternalLink />, onSelect: actions.open },
    {
      label: translate("shell.sessionMenu.rename"),
      icon: <Pencil />,
      onSelect: startRename,
      keepFocus: true,
    },
    {
      label: translate("shell.sessionMenu.copyLink"),
      icon: <Link2 />,
      onSelect: () => void actions.copyLink(),
    },
    {
      label: translate("shell.sessionMenu.copyMarkdown"),
      hint: MARKDOWN_HINT,
      icon: <ClipboardCopy />,
      onSelect: actions.copyMarkdown,
    },
    {
      label: translate("shell.sessionMenu.downloadMarkdown"),
      hint: MARKDOWN_HINT,
      icon: <FileDown />,
      onSelect: actions.downloadMarkdown,
    },
  ];
  if (actions.canStop)
    entries.push({
      label: translate("shell.sessionMenu.stop"),
      icon: <Square />,
      onSelect: actions.stop,
    });
  entries.push(
    "separator",
    actions.archived
      ? {
          label: translate("shell.sessionMenu.unarchive"),
          icon: <ArchiveRestore />,
          onSelect: actions.unarchive,
        }
      : {
          label: translate("shell.sessionMenu.archive"),
          icon: <Archive />,
          onSelect: actions.archive,
        },
  );
  return entries;
}
