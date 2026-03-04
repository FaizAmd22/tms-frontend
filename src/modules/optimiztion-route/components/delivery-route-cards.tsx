import { Flag02 } from "@untitledui/icons";
import { ComputedStopStats, DeliveryStop } from "../type";

export function DragIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="5.5" cy="4.5" r="1" fill="#94a3b8" />
      <circle cx="10.5" cy="4.5" r="1" fill="#94a3b8" />
      <circle cx="5.5" cy="8" r="1" fill="#94a3b8" />
      <circle cx="10.5" cy="8" r="1" fill="#94a3b8" />
      <circle cx="5.5" cy="11.5" r="1" fill="#94a3b8" />
      <circle cx="10.5" cy="11.5" r="1" fill="#94a3b8" />
    </svg>
  );
}

export function StartCard({ stop, eta }: { stop: DeliveryStop; eta: string }) {
  return (
    <div className="rounded-xl border border-info/30 bg-info/5 px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="bg-info/10 w-8 h-8 p-1.5 flex justify-center items-center rounded-2xl">
          <Flag02 className="text-info" />
        </div>
        <div>
          <p className="text-sm font-semibold text-dark-gray">{stop.name}</p>
          <p className="text-xs text-light-gray">{eta}</p>
        </div>
      </div>
    </div>
  );
}

export function EndCard({
  stop,
  stats,
}: {
  stop: DeliveryStop;
  stats?: ComputedStopStats;
}) {
  return (
    <div className="rounded-xl border border-success/30 bg-success/5 px-4 py-3">
      <div className="flex items-start gap-3">
        <div className="bg-success/10 w-8 h-8 p-1.5 flex justify-center items-center rounded-2xl">
          <Flag02 className="text-success" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">{stop.name}</p>
          <p className="mt-0.5 text-xs text-light-gray">
            {stats ? (
              stats.eta
            ) : (
              <span className="inline-block h-3 w-24 animate-pulse rounded bg-border" />
            )}
          </p>
          {stats && (
            <div className="mt-2 flex flex-col gap-1 text-xs">
              <p className="text-light-gray">
                Estimated Trip Distance:{" "}
                <span className="text-foreground">{stats.tripDistance}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}