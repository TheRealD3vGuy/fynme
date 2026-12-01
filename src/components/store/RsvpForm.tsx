import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getMyRsvp, submitRsvp } from "@/lib/events.functions";
import type { RsvpInput } from "@/lib/events";

type Form = Omit<RsvpInput, "consent"> & { consent: boolean };
const empty: Form = { guest_name: "", response: "yes", party_size: 1, dietary_requirements: "", notes: "", consent: false };

export function RsvpForm() {
  const load = useServerFn(getMyRsvp), send = useServerFn(submitRsvp);
  const [form, setForm] = useState<Form>(empty);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { load().then(r => { if (r) { setForm({ ...r, consent: true }); setSaved(true); } }).catch(() => {}); }, [load]);
  const set = (p: Partial<Form>) => setForm(f => ({ ...f, ...p }));
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.consent) { toast.error("Please agree so the host can use your answers for planning."); return; }
    setBusy(true);
    try { await send({ data: { ...form, consent: true } }); setSaved(true); toast.success("RSVP saved. Thank you!"); }
    catch (err) { toast.error(err instanceof Error ? err.message : "Unable to save your RSVP."); }
    finally { setBusy(false); }
  }
  return (
    <section id="rsvp" className="max-w-3xl border-t border-border py-10">
      <h2 className="font-display text-3xl font-bold uppercase">RSVP</h2>
      {saved && <p className="mt-2 text-sm text-accent">Your RSVP is saved — you can update it anytime before the event.</p>}
      <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><Label htmlFor="rsvp-name">Your name</Label><Input id="rsvp-name" required maxLength={160} value={form.guest_name} onChange={e => set({ guest_name: e.target.value })} /></div>
        <div className="sm:col-span-2"><Label>Will you attend?</Label><div className="mt-2 flex flex-wrap gap-2">
          {([["yes", "Yes, I'll be there"], ["maybe", "Maybe"], ["no", "Can't make it"]] as const).map(([v, l]) => <Button key={v} type="button" variant={form.response === v ? "default" : "outline"} onClick={() => set({ response: v })}>{l}</Button>)}
        </div></div>
        {form.response !== "no" && <div><Label htmlFor="rsvp-party">People in your party</Label><Input id="rsvp-party" type="number" min={1} max={20} value={form.party_size} onChange={e => set({ party_size: Math.min(20, Math.max(1, Number(e.target.value) || 1)) })} /></div>}
        {form.response !== "no" && <div className="sm:col-span-2"><Label htmlFor="rsvp-diet">Dietary requirements or allergies</Label><Textarea id="rsvp-diet" rows={3} maxLength={3000} placeholder="e.g. vegetarian, nut allergy, gluten-free for my kid" value={form.dietary_requirements} onChange={e => set({ dietary_requirements: e.target.value })} /></div>}
        <div className="sm:col-span-2"><Label htmlFor="rsvp-notes">Notes for the host</Label><Textarea id="rsvp-notes" rows={3} maxLength={5000} placeholder="Arriving late, need wheelchair access, bringing a dish…" value={form.notes} onChange={e => set({ notes: e.target.value })} /></div>
        <label className="flex items-start gap-2 text-sm text-muted-foreground sm:col-span-2"><input type="checkbox" className="mt-1 accent-accent" checked={form.consent} onChange={e => set({ consent: e.target.checked })} />I agree the host may use these answers (including AI-assisted summaries) to plan this event.</label>
        <div className="sm:col-span-2"><Button type="submit" size="lg" disabled={busy}>{busy ? "Saving…" : saved ? "Update RSVP" : "Send RSVP"}</Button></div>
      </form>
    </section>
  );
}
