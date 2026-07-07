export default function EventDrawer() {
  return (
    <section className="border-t border-slate-800 bg-slate-900 p-4">

      <div className="mx-auto flex max-w-7xl items-center justify-between">

        <div>

          <div className="text-xs uppercase text-slate-500">
            Live Now
          </div>

          <div className="text-lg font-semibold">
            Rum Lunch at Hot Tin Roof
          </div>

          <div className="text-sm text-cyan-400">
            Ends in 48 minutes
          </div>

        </div>

        <button className="rounded-xl bg-amber-500 px-4 py-2 font-semibold text-black">
          Details
        </button>

      </div>

    </section>
  );
}