import { Coins, Map, Sparkles } from "lucide-react";

// Sample session data adapted from the native app's preview fixture.
export const SlimeCampPreview = () => (
  <div
    aria-hidden="true"
    className="border-border bg-card/90 mt-auto w-full max-w-sm rounded-xl border p-3 text-xs shadow-sm"
  >
    <div className="flex items-center gap-2 font-semibold">
      <Map className="size-4 shrink-0" />
      <span className="min-w-0 flex-1">Henesys Hunting Ground I</span>
      <span className="tabular-nums">23:54</span>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <div className="rounded-lg bg-(--slime-camp-fern) p-2">
        <p className="flex items-center gap-1 font-medium">
          <Sparkles className="size-3 shrink-0" /> EXP / hr
        </p>
        <p className="mt-1 font-mono text-base font-semibold">121,353</p>
      </div>
      <div className="rounded-lg bg-(--slime-camp-honey) p-2">
        <p className="flex items-center gap-1 font-medium">
          <Coins className="size-3 shrink-0" /> Mesos / hr
        </p>
        <p className="mt-1 font-mono text-base font-semibold">49,707</p>
      </div>
    </div>
    <div className="mt-3 flex justify-between gap-2 font-medium">
      <span>Lv. 44</span>
      <span className="tabular-nums">353,950 / 468,450 EXP</span>
    </div>
    <div className="bg-foreground mt-1.5 h-2 rounded-full p-px">
      <div className="h-full w-3/4 rounded-full bg-(--slime-camp-experience)" />
    </div>
  </div>
);
