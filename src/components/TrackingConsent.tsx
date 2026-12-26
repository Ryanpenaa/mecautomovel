import { useEffect, useState } from "react";
import { loadTrackUp, readTrackingConsent, saveTrackingConsent, type TrackingConsent as Choice } from "../lib/trackup-pt";

export function TrackingConsent() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const choice = readTrackingConsent();
    setReady(true);
    setOpen(choice === null);
    if (choice === "granted") loadTrackUp();
  }, []);
  const choose = (choice: Choice) => {
    saveTrackingConsent(choice);
    setOpen(false);
  };
  if (!ready) return null;
  return <>
    <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center">
      <button type="button" className="text-xs font-medium text-slate-600 underline underline-offset-4" onClick={() => setOpen(true)}>Preferências de privacidade</button>
    </footer>
    {open && <section aria-label="Preferências de privacidade e cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-xl flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-950 shadow-2xl sm:inset-x-4 sm:bottom-4">
      <div>
        <h2 className="text-sm font-bold">Privacidade e cookies</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">Usamos o TrackUp e o Píxel da Meta para medir visitas e resultados publicitários no site. Só ativamos estas tecnologias no navegador se autorizar. Pode continuar a navegar e comprar sem autorizar.</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500" onClick={() => choose("denied")}>Recusar</button>
        <button type="button" className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500" onClick={() => choose("granted")}>Aceitar</button>
      </div>
    </section>}
  </>;
}
