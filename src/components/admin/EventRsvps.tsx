import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listEventRsvps, summarizeRsvps } from "@/lib/events.functions";

export function EventRsvps({ eventId }: { eventId: string }) {
  const qc = useQueryClient();
  const key = ["admin", "event-rsvps", eventId];
  const { data, isLoading } = useQuery({ queryKey: key, queryFn: () => listEventRsvps({ data: eventId }) });
  const [busy, setBusy] = useState(false);
  const rsvps = data?.rsvps ?? [];
  const count = (r: string) => rsvps.filter(x => x.response === r).reduce((n, x) => n + x.party_size, 0);
  async function summarize() {
    setBusy(true);
    try { await summarizeRsvps({ data: eventId }); toast.success("Planning summary ready."); qc.invalidateQueries({ queryKey: key }); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Summary failed."); }
    finally { setBusy(false); }
  }
  if (isLoading) return <p className="p-3 text-sm text-muted-foreground">Loading RSVPs…</p>;
  const stale = data?.summary && data.summary.source_fingerprint !== String(rsvps.length);
  return (
    <div className="space-y-4 border-t border-border bg-card/50 p-4">
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span><b className="text-accent">{count("yes")}</b> attending</span>
        <span><b>{count("maybe")}</b> maybe</span>
        <span className="text-muted-foreground">{rsvps.filter(x => x.response === "no").length} declined</span>
        <Button size="sm" className="ml-auto" onClick={summarize} disabled={busy || !rsvps.length}><Sparkles className="h-4 w-4" />{busy ? "Summarizing…" : data?.summary ? "Refresh AI summary" : "AI planning summary"}</Button>
      </div>
      {data?.summary?.summary && (
        <div className="border border-border bg-background p-4">
          <p className="section-label text-xs text-muted-foreground">AI planning summary{data.summary.generated_at && ` · ${new Date(data.summary.generated_at).toLocaleString()}`}{stale && " · new RSVPs since"}</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{data.summary.summary}</p>
        </div>
      )}
      {rsvps.length === 0 ? <p className="text-sm text-muted-foreground">No RSVPs yet.</p> : (
        <div className="divide-y divide-border border border-border text-sm">
          {rsvps.map(r => (
            <div key={r.id} className="p-3">
              <p><b>{r.guest_name}</b> · <span className="uppercase">{r.response}</span>{r.response !== "no" && ` · party of ${r.party_size}`}</p>
              {r.dietary_requirements && <p className="text-muted-foreground">Dietary: {r.dietary_requirements}</p>}
              {r.notes && <p className="text-muted-foreground">Notes: {r.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
