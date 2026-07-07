import { MapPinned } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-amber-500 p-2 text-slate-950">
            <MapPinned size={22}/>
          </div>

          <div>

            <h1 className="text-xl font-bold">
              BBS Events
            </h1>

            <p className="text-sm text-cyan-400">
              Key West Rum Fest 2026
            </p>

          </div>

        </div>

        <div className="text-right">

          <div className="text-xs uppercase text-slate-500">
            Live Events
          </div>

          <div className="text-2xl font-bold text-green-400">
            5
          </div>

        </div>

      </div>

    </header>
  );
}