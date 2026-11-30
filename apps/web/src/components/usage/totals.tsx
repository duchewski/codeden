import type { UsageReport } from "@codeden/contracts";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/stores/locale";
import { isApiEquivalent, money, percent, tokens, totalTokens, trend } from "./format";

function Tile({
  label,
  value,
  sub,
  delta,
  testId,
}: {
  label: ReactNode;
  value: string;
  sub: ReactNode;
  delta?: { text: string; up: boolean } | null;
  testId?: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-card px-4 py-3">
      <div className="flex items-center gap-1.5 text-2xs text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-baseline gap-2">
        <span data-testid={testId} className="truncate text-2xl font-semibold tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            title="Compared with the previous period of the same length"
            className="inline-flex items-center text-2xs text-muted-foreground tabular-nums"
          >
            {delta.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
            {delta.text}
          </span>
        )}
      </div>
      <div className="mt-0.5 truncate text-2xs text-muted-foreground tabular-nums">{sub}</div>
    </div>
  );
}

/** Headline numbers for the range: spend, tokens, cache hit rate and averages. */
export function UsageTotals({ report }: { report: UsageReport }) {
  const { t } = useTranslation();
  const totals = report.totals;
  const p = report.previousTotals;
  const estimated = totals.estimatedCostUsd > 0;
  const apiEquivalent = isApiEquivalent(report.billing);
  const perDay = totals.costUsd / Math.max(1, report.days.length);
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      <Tile
        testId="usage-total"
        label={
          <>
            {apiEquivalent ? t("usage.totals.apiEquivalentCost") : t("usage.totals.spend")}
            {apiEquivalent && (
              <span
                className="rounded border border-border px-1 text-3xs"
                title="You use a subscription login: this is what the same work would cost on API credits, not your bill."
              >
                {t("usage.totals.subscriptionBadge")}
              </span>
            )}
          </>
        }
        value={money(totals.costUsd, estimated)}
        delta={trend(totals.costUsd, p.costUsd)}
        sub={
          estimated
            ? `${money(perDay)}/dia · ${money(totals.estimatedCostUsd)} estimado`
            : t("usage.totals.perDayAverage", { amount: money(perDay) })
        }
      />
      <Tile
        testId="usage-tokens"
        label={t("usage.totals.tokens")}
        value={tokens(totalTokens(totals))}
        delta={trend(totalTokens(totals), totalTokens(p))}
        sub={t("usage.totals.tokensSub", {
          inbound: tokens(totals.inputTokens),
          outbound: tokens(totals.outputTokens),
          cached: tokens(totals.cacheReadTokens),
        })}
      />
      <Tile
        label={t("usage.totals.cacheHitRate")}
        value={percent(totals.cacheHitRate)}
        sub={t("usage.totals.cacheWrites", { count: tokens(totals.cacheWriteTokens) })}
      />
      <Tile
        label={t("usage.totals.perSession")}
        value={
          report.averages.perSessionUsd === null
            ? "—"
            : money(report.averages.perSessionUsd, estimated)
        }
        sub={t("usage.totals.sessionSub", {
          sessions: totals.sessions.toLocaleString("en-US"),
          turns: totals.turns.toLocaleString("en-US"),
        })}
      />
      <Tile
        label={t("usage.totals.perMergedPr")}
        value={
          report.averages.perMergedPrUsd === null ? "—" : money(report.averages.perMergedPrUsd)
        }
        sub={
          report.averages.mergedPrs > 0
            ? `${report.averages.mergedPrs} merged PRs`
            : t("usage.totals.noMergedPrs")
        }
      />
    </div>
  );
}

/** A short note under the totals when some turns could not be priced. */
export function UnpricedNote({ report, className }: { report: UsageReport; className?: string }) {
  const { t } = useTranslation();
  if (report.totals.unpricedTurns === 0) return null;
  return (
    <p className={cn("text-2xs text-muted-foreground", className)}>
      {t("usage.totals.unpricedNote", { count: report.totals.unpricedTurns })}
    </p>
  );
}
