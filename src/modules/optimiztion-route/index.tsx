/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import dynamic from "next/dynamic";
import { useState, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import StatusBadge from "@/modules/delivery-tracker/components/status-badge";
import HeaderCard from "@/shared/components/header-card";
import { Buttons } from "@/shared/ui/button";
import {
  Clock,
  NavigationPointer01,
  RefreshCcw03,
  Route,
} from "@untitledui/icons";
import EstimatedCostModal from "@/modules/optimiztion-route/components/estimated-cost-modal";
import {
  ComputedStopStats,
  CostDetail,
  DeliveryStop,
  RouteData,
  RouteStop,
} from "@/modules/optimiztion-route/type";
import {
  addSeconds,
  formatDistance,
  formatDuration,
  formatETA,
} from "@/shared/utils";
import DestinationData from "@/modules/optimiztion-route/mock-data/destination-data.json";
import {
  EndCard,
  StartCard,
} from "@/modules/optimiztion-route/components/delivery-route-cards";
import { SortableDestinationCard } from "@/modules/optimiztion-route/components/sortable-destination-card";
import { fetchOSRMTrip } from "@/modules/optimiztion-route/hooks/fetch-osm-trip";

const OptimizationRouteMap = dynamic(
  () => import("@/modules/optimiztion-route/components/route-map"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface">
        <span className="text-sm text-light-gray">Loading map...</span>
      </div>
    ),
  }
);

const initialStops: DeliveryStop[] = DestinationData as DeliveryStop[];
const LOADING_TIME_MINUTES = 30;

const OptimizationRoute = () => {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");
  const [stops, setStops] = useState<DeliveryStop[]>(initialStops);
  const [routeKey, setRouteKey] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [routeData, setRouteData] = useState<RouteData | null>(null);
  const [costModal, setCostModal] = useState<{
    open: boolean;
    stopName: string;
    costDetail: CostDetail;
  }>({
    open: false,
    stopName: "",
    costDetail: { fuelCost: 0, fuelRate: 1250, distance: 0, tollCost: 0 },
  });

  const startStop = stops.find((s) => s.type === "start")!;
  const destinationStops = stops.filter((s) => s.type === "destination");
  const endStop = stops.find((s) => s.type === "stop")!;
  const startETA = useMemo(() => formatETA(new Date()), []);
  const router = useRouter();

  const routeStops: RouteStop[] = useMemo(
    () => [
      {
        id: startStop.id,
        name: startStop.name,
        position: startStop.position,
        type: "start",
      },
      ...destinationStops.map((s) => ({
        id: s.id,
        name: s.name,
        position: s.position,
        type: "destination" as const,
      })),
      {
        id: endStop.id,
        name: endStop.name,
        position: endStop.position,
        type: "stop",
      },
    ],
    [stops]
  );

  const computedStats = useMemo(() => {
    if (!routeData) return { destinations: null, endStop: null, summary: null };

    const startTime = new Date();
    const loadingSeconds = LOADING_TIME_MINUTES * 60;
    const destinations: ComputedStopStats[] = destinationStops.map((_, idx) => {
      let travelSeconds = 0;
      for (let i = 0; i <= idx; i++) {
        travelSeconds += routeData.legs[i]?.duration ?? 0;
      }
      travelSeconds += idx * loadingSeconds;

      const eta = formatETA(addSeconds(startTime, travelSeconds));
      const leg = routeData.legs[idx];
      return {
        eta,
        tripDistance: leg ? formatDistance(leg.distance) : "—",
        tripDuration: leg ? formatDuration(leg.duration) : "—",
      };
    });

    const lastLeg = routeData.legs[routeData.legs.length - 1];
    let endTravelSeconds = 0;
    for (const leg of routeData.legs) endTravelSeconds += leg.duration;
    endTravelSeconds += destinationStops.length * loadingSeconds;

    const endStopStats: ComputedStopStats = {
      eta: formatETA(addSeconds(startTime, endTravelSeconds)),
      tripDistance: lastLeg ? formatDistance(lastLeg.distance) : "—",
      tripDuration: lastLeg ? formatDuration(lastLeg.duration) : "—",
    };

    return {
      destinations,
      endStop: endStopStats,
      summary: {
        totalTrip: formatDistance(routeData.totalDistance),
        estimatedTime: formatDuration(routeData.totalDuration),
      },
    };
  }, [routeData, destinationStops]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setStops((prev) => {
      const destinations = prev.filter((s) => s.type === "destination");
      const oldIdx = destinations.findIndex((s) => s.id === active.id);
      const newIdx = destinations.findIndex((s) => s.id === over.id);
      if (oldIdx === -1 || newIdx === -1) return prev;

      const reordered = arrayMove(destinations, oldIdx, newIdx);
      return [
        prev.find((s) => s.type === "start")!,
        ...reordered,
        prev.find((s) => s.type === "stop")!,
      ];
    });

    setRouteKey((k) => k + 1);
    setRouteData(null);
  }, []);

  const handleReoptimize = async () => {
    setIsOptimizing(true);
    setRouteData(null);

    try {
      const tripStops = [startStop, ...destinationStops];
      const positions = tripStops.map((s) => s.position);
      const { orderedIndices } = await fetchOSRMTrip(positions);

      const reordered: DeliveryStop[] = [];
      for (const idx of orderedIndices) {
        if (tripStops[idx]) reordered.push(tripStops[idx]);
      }

      const startIdx = reordered.findIndex((s) => s.type === "start");
      if (startIdx > 0) {
        const [s] = reordered.splice(startIdx, 1);
        reordered.unshift(s);
      }

      for (const s of tripStops) {
        if (!reordered.find((r) => r.id === s.id)) reordered.push(s);
      }

      setStops([...reordered, endStop]);
      setRouteKey((k) => k + 1);
    } catch (err) {
      console.error("Re-optimize failed:", err);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <HeaderCard
        title="Set Optimization Route"
        subtitle={key || "-"}
        rightComponent={<StatusBadge status="Pending" size="text-md" />}
      />

      <div
        className="relative overflow-hidden rounded-xl border border-border"
        style={{ height: "calc(100vh - 220px)", minHeight: 520 }}
      >
        <div className="absolute inset-0">
          <OptimizationRouteMap
            key={routeKey}
            stops={routeStops}
            onRouteData={setRouteData}
          />
        </div>

        <div
          className="absolute bottom-0 right-3 top-3 z-1000 flex w-[25%] h-[72vh] flex-col bg-background shadow-xl rounded-xl"
          style={{ borderLeft: "1px solid var(--color-border)" }}
        >
          <div className="px-5 pb-4 pt-6">
            <h2 className="text-xl font-semibold text-dark-gray">
              Delivery Route
            </h2>
            <p className="mt-0.5 text-sm text-light-gray">
              This route has been optimized by our system.
            </p>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-5 px-5 pt-5">
            <div className="flex flex-col justify-center gap-2 p-3 rounded-xl bg-second-bg">
              <div className="flex items-center gap-1">
                <Route className="text-primary w-4 h-4" />
                <p className="text-sm text-dark-gray">Total Trip</p>
              </div>
              <p className="text-sm font-semibold text-dark-gray">
                {computedStats.summary ? (
                  computedStats.summary.totalTrip
                ) : (
                  <span className="inline-block h-4 w-16 animate-pulse rounded bg-border" />
                )}
              </p>
            </div>

            <div className="flex flex-col justify-center gap-2 p-3 rounded-xl bg-second-bg">
              <div className="flex items-center gap-1">
                <Clock className="text-primary w-4 h-4" />
                <p className="text-sm text-dark-gray">Estimated Time</p>
              </div>
              <p className="text-sm font-semibold text-dark-gray">
                {computedStats.summary ? (
                  computedStats.summary.estimatedTime
                ) : (
                  <span className="inline-block h-4 w-20 animate-pulse rounded bg-border" />
                )}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-3 mt-3">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={destinationStops.map((s) => s.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex flex-col gap-2">
                  <StartCard stop={startStop} eta={startETA} />

                  {destinationStops.map((stop, idx) => (
                    <SortableDestinationCard
                      key={stop.id}
                      stop={stop}
                      index={idx + 1}
                      stats={computedStats.destinations?.[idx]}
                    />
                  ))}

                  <EndCard
                    stop={endStop}
                    stats={computedStats.endStop ?? undefined}
                  />
                </div>
              </SortableContext>
            </DndContext>
          </div>

          <div className="flex items-center gap-3 border-t border-border px-4 py-4">
            <Buttons
              variant="transparent"
              isBold
              handleClick={handleReoptimize}
              disabled={isOptimizing}
            >
              <RefreshCcw03
                className={`w-4 h-4 ${isOptimizing ? "animate-spin" : ""}`}
              />
              Re-optimize
            </Buttons>
            <Buttons variant="primary" isBold handleClick={() => router.back()}>
              <NavigationPointer01 className="w-4 h-4" /> Set Route
            </Buttons>
          </div>
        </div>
      </div>

      <EstimatedCostModal
        open={costModal.open}
        onClose={() => setCostModal((prev) => ({ ...prev, open: false }))}
        stopName={costModal.stopName}
        costDetail={costModal.costDetail}
      />
    </div>
  );
};

export default OptimizationRoute;
