import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inviteLink } from "@/lib/events";

export function InviteQr({ code }: { code: string }) {
  const [src, setSrc] = useState("");
  const [link, setLink] = useState("");
  useEffect(() => {
    if (!/^[A-Z0-9]{6}$/.test(code)) { setSrc(""); return; }
    const url = inviteLink(window.location.origin, code);
    setLink(url);
    QRCode.toDataURL(url, { width: 512, margin: 2, color: { dark: "#1C1B1B", light: "#F2F0ED" } }).then(setSrc).catch(() => setSrc(""));
  }, [code]);
  if (!src) return null;
  return (
    <div className="mt-4 flex flex-wrap items-start gap-4 border border-border bg-card p-4">
      <img src={src} alt={`QR code for invite ${code}`} className="h-40 w-40" />
      <div className="min-w-0 flex-1 space-y-2 text-sm">
        <p>Guests who scan this skip typing the code. Works only once the event is saved and published.</p>
        <p className="break-all font-mono text-xs text-muted-foreground">{link}</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" variant="outline"><a href={src} download={`invite-${code}.png`}><Download className="h-4 w-4" /> Download QR</a></Button>
          <Button size="sm" variant="ghost" onClick={() => void navigator.clipboard.writeText(link)}>Copy link</Button>
        </div>
      </div>
    </div>
  );
}
