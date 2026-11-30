import type { UsageSessionRow } from "@codeden/contracts";
import { Link } from "@tanstack/react-router";
import { GitMerge, GitPullRequest } from "lucide-react";
import { ProviderMark } from "@/components/common/bits";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ago } from "@/lib/format";
import { useTranslation } from "@/stores/locale";
import { money, tokens } from "./format";

/** Sessions ranked by cost, each linking to its transcript. */
export function TopSessionsTable({
  sessions,
  empty,
  limit = 10,
}: {
  sessions: UsageSessionRow[];
  empty?: string;
  limit?: number;
}) {
  const { t } = useTranslation();
  const sourceLabels: Record<UsageSessionRow["source"], string> = {
    user: t("usage.sessions.source.user"),
    orchestrator: t("usage.sessions.source.orchestrator"),
    pm: t("usage.sessions.source.pm"),
    automation: t("usage.sessions.source.automation"),
    factory: t("usage.sessions.source.factory"),
  };
  const emptyLabel = empty ?? t("usage.sessions.empty");
  if (sessions.length === 0) {
    return <p className="py-8 text-center text-xs text-muted-foreground">{emptyLabel}</p>;
  }
  return (
    <Table className="text-xs" data-testid="top-sessions">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="h-8 text-2xs">{t("usage.sessions.col.session")}</TableHead>
          <TableHead className="h-8 text-2xs">{t("usage.sessions.col.model")}</TableHead>
          <TableHead className="h-8 text-2xs">{t("usage.sessions.col.startedBy")}</TableHead>
          <TableHead className="h-8 text-right text-2xs">{t("usage.sessions.col.turns")}</TableHead>
          <TableHead className="h-8 text-right text-2xs">
            {t("usage.sessions.col.tokens")}
          </TableHead>
          <TableHead className="h-8 text-right text-2xs">{t("usage.sessions.col.cost")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sessions.slice(0, limit).map((s) => (
          <TableRow key={s.sessionId}>
            <TableCell className="max-w-80 py-2">
              <Link
                to="/sessions/$sessionId"
                params={{ sessionId: s.sessionId }}
                className="block truncate font-medium hover:underline"
              >
                {s.title}
              </Link>
              <span className="flex items-center gap-1.5 text-2xs text-muted-foreground">
                {s.projectName ??
                  (s.role === "orchestrator"
                    ? t("usage.sessions.source.orchestrator")
                    : t("usage.sessions.noProject"))}
                <span className="text-muted-foreground/50">·</span>
                {ago(s.lastAt)}
                {s.pr && (
                  <span className="inline-flex items-center gap-0.5">
                    <span className="text-muted-foreground/50">·</span>
                    {s.pr.state === "merged" ? (
                      <GitMerge className="size-3 text-status-done" />
                    ) : (
                      <GitPullRequest className="size-3" />
                    )}
                    #{s.pr.number}
                  </span>
                )}
              </span>
            </TableCell>
            <TableCell className="py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-2xs text-muted-foreground">
                <ProviderMark provider={s.provider} className="size-3.5 text-[8px]" />
                {s.model}
              </span>
            </TableCell>
            <TableCell className="py-2 text-muted-foreground">{sourceLabels[s.source]}</TableCell>
            <TableCell className="py-2 text-right text-muted-foreground tabular-nums">
              {s.turns}
            </TableCell>
            <TableCell className="py-2 text-right text-muted-foreground tabular-nums">
              {tokens(s.tokens)}
            </TableCell>
            <TableCell className="py-2 text-right font-mono font-medium tabular-nums">
              {money(s.costUsd, s.estimated)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
