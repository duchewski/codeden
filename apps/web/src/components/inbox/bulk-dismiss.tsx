import { INBOX_BULK_MAX, type InboxItem } from "@codeden/contracts";
import { useMutation } from "@tanstack/react-query";
import { CheckCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
import { Button } from "@/components/ui/button";
import { type CodeDenClient, useClient } from "@/lib/api";
import { splitForDismiss } from "@/lib/inbox";
import { useTranslation } from "@/stores/locale";

/** How long a bulk dismiss can be undone from its toast. */
export const UNDO_MS = 10_000;

/** How many of the items that stay the confirmation names. */
const NAMED = 5;

type Translate = ReturnType<typeof useTranslation>["t"];

const noticesOf = (t: Translate) => (n: number) =>
  `${n} ${t(n === 1 ? "inbox.bulk.notice.one" : "inbox.bulk.notice.other")}`;

/** "3 items that wait on you stay" (or "1 item that waits on you stays"). */
const stayLineOf = (t: Translate) => (n: number) =>
  n === 1 ? t("inbox.bulk.staying.one") : t("inbox.bulk.staying.other", { count: n });

/** A toast's line for the items the server kept: "3 items that wait on you stay.", or none. */
function keptLine(kept: number, stayLine: (n: number) => string): string | undefined {
  return kept > 0 ? `${stayLine(kept)}.` : undefined;
}

/** `message` ending as a sentence, so another can follow it. */
function sentence(message: string): string {
  return /[.!?]$/.test(message) ? message : `${message}.`;
}

/** `ids` split into requests the server accepts (at most {@link INBOX_BULK_MAX} each). */
function batches(ids: string[]): string[][] {
  const out: string[][] = [];
  for (let i = 0; i < ids.length; i += INBOX_BULK_MAX) out.push(ids.slice(i, i + INBOX_BULK_MAX));
  return out;
}

/**
 * Undo from the toast: reopens exactly what the dismiss closed (`POST /api/inbox/restore`). When
 * a later request fails, the toast still says what the earlier ones reopened.
 */
async function undo(
  client: CodeDenClient,
  ids: string[],
  what: (n: number) => string,
  t: Translate,
) {
  let restored = 0;
  try {
    for (const batch of batches(ids)) restored += (await client.restoreInbox(batch)).restored;
    toast.success(`${t("inbox.bulk.toast.restored")}${what(restored)}`);
  } catch (e) {
    const message =
      restored > 0
        ? `${t("inbox.bulk.toast.restored")}${what(restored)}, then couldn't restore the rest`
        : t("inbox.bulk.toast.undoFailed");
    toast.error(message, { description: (e as Error).message });
  }
}

/** What a bulk dismiss did, over all its requests; `error` when a later request failed. */
interface BulkResult {
  dismissed: number;
  ids: string[];
  kept: number;
  error?: Error;
}

/**
 * Dismiss several items (§11.1), then a toast with **Undo** for {@link UNDO_MS}. More than
 * {@link INBOX_BULK_MAX} go in several requests, so every item counted is dismissed. Undo needs
 * nothing from the component, so it still works once the dismissed items (and this button with
 * them) are gone. `what` names the items: "6 notices".
 */
export function useBulkDismiss(what: (n: number) => string) {
  const client = useClient();
  const { t } = useTranslation();
  const stayLine = stayLineOf(t);
  return useMutation({
    mutationFn: async (items: InboxItem[]): Promise<BulkResult> => {
      const total: BulkResult = { dismissed: 0, ids: [], kept: 0 };
      for (const batch of batches(items.map((i) => i.id))) {
        try {
          const res = await client.dismissInbox(batch);
          total.dismissed += res.dismissed;
          total.ids.push(...res.ids);
          total.kept += res.kept;
        } catch (e) {
          // Some already went: keep their Undo rather than only reporting the failure.
          if (total.ids.length === 0) throw e;
          return { ...total, error: e as Error };
        }
      }
      return total;
    },
    onError: (e: Error) =>
      toast.error(t("inbox.bulk.toast.dismissFailed"), { description: e.message }),
    onSuccess: (res) => {
      const kept = keptLine(res.kept, stayLine);
      if (res.dismissed === 0) {
        toast.warning(t("inbox.bulk.toast.nothing"), { description: kept });
        return;
      }
      const action = {
        label: t("inbox.bulk.undo"),
        onClick: () => void undo(client, res.ids, what, t),
      };
      if (res.error) {
        // The reason first, then what the requests that went through kept, as on success.
        const reason = res.error.message;
        toast.error(
          `${t("inbox.bulk.toast.dismissed")}${what(res.dismissed)}, then couldn't dismiss the rest`,
          {
            description: kept ? `${sentence(reason)} ${kept}` : reason,
            action,
            duration: UNDO_MS,
          },
        );
        return;
      }
      toast.success(`${t("inbox.bulk.toast.dismissed")}${what(res.dismissed)}`, {
        description: kept,
        action,
        duration: UNDO_MS,
      });
    },
  });
}

/** An item that stays, as the confirmation names it. */
export interface StayingItem {
  id: string;
  title: string;
}

/**
 * The inbox header's **Dismiss N** (§11.1): dismisses the notices in the current view (`items`,
 * what the active tab lists) after a short confirmation that names what stays. Items that wait
 * on the user stay, with the view's conflicts (`alsoStaying`). Hidden when nothing would go.
 */
export function DismissView({
  items,
  alsoStaying = [],
}: {
  items: InboxItem[];
  alsoStaying?: StayingItem[];
}) {
  const [confirming, setConfirming] = useState(false);
  const { t } = useTranslation();
  const notices = noticesOf(t);
  const stayLine = stayLineOf(t);
  const bulk = useBulkDismiss(notices);
  const { dismiss, stay } = splitForDismiss(items);
  const staying: StayingItem[] = [...alsoStaying, ...stay];
  const n = dismiss.length;
  if (n === 0) return null;
  const named = staying.slice(0, NAMED);
  const more = staying.length - named.length;

  return (
    <>
      <Button
        size="sm"
        variant="ghost"
        className="text-muted-foreground"
        title={`Dismiss the ${notices(n)} in this view`}
        onClick={() => setConfirming(true)}
        disabled={bulk.isPending}
      >
        <CheckCheck /> {t("inbox.bulk.dismissButton", { count: n })}
      </Button>
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("inbox.bulk.confirm.title", { count: notices(n) })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {notices(n)} {t("inbox.bulk.confirm.body")}
              {staying.length > 0 ? `; ${stayLine(staying.length)}.` : "."}{" "}
              {t("inbox.bulk.confirm.undoHint")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {named.length > 0 && (
            <div className="min-w-0 text-[13px]" data-testid="dismiss-staying">
              <div className="mb-1.5 text-2xs text-muted-foreground">
                {t("inbox.bulk.confirm.staying")}
              </div>
              <ul className="space-y-1">
                {named.map((s) => (
                  <li key={s.id} className="truncate">
                    {s.title}
                  </li>
                ))}
              </ul>
              {more > 0 && (
                <div className="mt-1 text-muted-foreground">
                  {t("inbox.bulk.confirm.more", { count: more })}
                </div>
              )}
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>{t("inbox.bulk.confirm.cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => bulk.mutate(dismiss)}>
              {t("inbox.bulk.dismissButton", { count: n })}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
