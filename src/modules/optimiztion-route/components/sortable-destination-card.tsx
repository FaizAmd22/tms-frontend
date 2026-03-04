import { useSortable } from "@dnd-kit/sortable";
import { DestinationCardProps } from "../type";
import { DragIcon } from "./delivery-route-cards";
import { Building02 } from "@untitledui/icons";
import { CSS } from "@dnd-kit/utilities";

export function SortableDestinationCard({ stop, stats }: DestinationCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : ("auto" as const),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded-xl bg-background pl-4 py-1 transition-shadow"
    >
      <div className="flex items-center gap-3">
        <button
          className="mt-0.5 cursor-grab touch-none text-light-gray active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder"
        >
          <DragIcon />
        </button>

        <div className="flex gap-3 p-3 border border-border rounded-xl flex-1">
          <div className="bg-primary/10 w-8 h-8 p-1.5 flex justify-center items-center rounded-2xl">
            <Building02 className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-dark-gray">{stop.name}</p>
            <p className="mt-0.5 text-xs text-light-gray">
              ETA:{" "}
              {stats ? (
                stats.eta
              ) : (
                <span className="inline-block h-3 w-24 animate-pulse rounded bg-border" />
              )}
            </p>
            <div className="mt-1 flex flex-col text-xs gap-1">
              <p className="text-light-gray">
                Estimated Trip Distance:{" "}
                <span className="text-foreground">
                  {stats ? (
                    stats.tripDistance
                  ) : (
                    <span className="inline-block h-3 w-12 animate-pulse rounded bg-border" />
                  )}
                </span>
              </p>
              <p className="text-light-gray">
                Estimated Trip Duration:{" "}
                <span className="text-foreground">
                  {stats ? (
                    stats.tripDuration
                  ) : (
                    <span className="inline-block h-3 w-12 animate-pulse rounded bg-border" />
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}