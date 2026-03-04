"use client";
/* eslint-disable @next/next/no-img-element */

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import StatusBadge from "@/modules/delivery-tracker/components/status-badge";
import HeaderCard from "@/shared/components/header-card";
import type { TrackStop } from "@/modules/track-delivery/components/track-delivery-map";
import { Building02, Car01, Clock, Flag02, Route } from "@untitledui/icons";

const TrackDeliveryMap = dynamic(
  () => import("@/modules/track-delivery/components/track-delivery-map"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface">
        <span className="text-sm text-light-gray">Loading map...</span>
      </div>
    ),
  }
);

interface StopItem {
  id: number;
  name: string;
  eta: string;
  tripDistance: string;
  loadingTime: string;
  position: [number, number];
}

type DeliveryStatus = "Completed" | "Delayed" | "Delivery Queue";

type AnimPhase =
  | { phase: "traveling"; toIdx: number; progress: number }
  | { phase: "dwelling"; atIdx: number };

function getDeliveryStatus(
  waypointIdx: number,
  anim: AnimPhase,
  totalWaypoints: number
): DeliveryStatus {
  if (anim.phase === "traveling") {
    if (waypointIdx < anim.toIdx) return "Completed";
    if (waypointIdx === anim.toIdx) return "Delayed";
    return "Delivery Queue";
  } else {
    if (waypointIdx <= anim.atIdx) return "Completed";
    if (waypointIdx === anim.atIdx + 1 && anim.atIdx < totalWaypoints)
      return "Delayed";
    return "Delivery Queue";
  }
}

const VEHICLE = { plate: "B 9924 VEN", type: "Truck" };
const DRIVER = { name: "Fandi Sucipto", avatar: "" };
const STATS = { totalTrip: "79 KM", estimatedTime: "2 Hours 36 Minutes" };

const DEPOT: [number, number] = [-6.1953, 106.8272];

const STOPS: StopItem[] = [
  {
    id: 1,
    name: "Toko 1 - Penjaringan",
    eta: "Tue, 10 Feb 2026 | 09:45",
    tripDistance: "12 KM",
    loadingTime: "10 minutes",
    position: [-6.1241, 106.8062],
  },
  {
    id: 2,
    name: "Toko 2 - Kelapa Gading",
    eta: "Tue, 10 Feb 2026 | 10:50",
    tripDistance: "28 KM",
    loadingTime: "10 minutes",
    position: [-6.1565, 106.9015],
  },
  {
    id: 3,
    name: "Toko 3 - Cawang",
    eta: "Tue, 10 Feb 2026 | 11:42",
    tripDistance: "41 KM",
    loadingTime: "15 minutes",
    position: [-6.2441, 106.8719],
  },
  {
    id: 4,
    name: "Toko 4 - Lebak Bulus",
    eta: "Tue, 10 Feb 2026 | 12:30",
    tripDistance: "58 KM",
    loadingTime: "10 minutes",
    position: [-6.2897, 106.774],
  },
  {
    id: 5,
    name: "Toko 5 - Tangerang",
    eta: "Tue, 10 Feb 2026 | 13:50",
    tripDistance: "79 KM",
    loadingTime: "20 minutes",
    position: [-6.1783, 106.6319],
  },
];

const RETURN_DEPOT: StopItem = {
  id: 99,
  name: "Logistic Jakarta Pusat",
  eta: "Tue, 10 Feb 2026 | 15:20",
  tripDistance: "95 KM",
  loadingTime: "15 minutes",
  position: DEPOT,
};

const ALL_WAYPOINTS: [number, number][] = [
  DEPOT,
  ...STOPS.map((s) => s.position),
  DEPOT,
];

const TOTAL_WAYPOINTS = STOPS.length + 1;

const STATUS_CONFIG: Record<
  DeliveryStatus,
  { bg: string; text: string; dot: string }
> = {
  Completed: { bg: "bg-success/15", text: "text-success", dot: "bg-success" },
  Delayed: { bg: "bg-warning/15", text: "text-warning", dot: "bg-warning" },
  "Delivery Queue": {
    bg: "bg-gray-100",
    text: "text-gray-400",
    dot: "bg-gray-300",
  },
};

function DeliveryStatusBadge({ status }: { status: DeliveryStatus }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${cfg.bg} ${cfg.text}`}
    >
      <span className={`size-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
}

function DriverAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
      {initials}
    </div>
  );
}

function TimelineDot({ status }: { status: DeliveryStatus | "depot" }) {
  if (status === "depot" || status === "Completed") {
    return (
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-success z-10 shadow-sm">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8L6.5 11.5L13 4.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }
  if (status === "Delayed") {
    return (
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-warning bg-white z-10 shadow-sm">
        <div className="size-3 rounded-full bg-warning" />
      </div>
    );
  }
  return (
    <div className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-gray-200 bg-white z-10">
      <div className="size-3 rounded-full bg-gray-300" />
    </div>
  );
}

function VerticalLine({
  completed,
  dashed,
}: {
  completed: boolean;
  dashed?: boolean;
}) {
  if (completed && !dashed) {
    return <div className="w-0.5 flex-1 min-h-4 bg-success" />;
  }
  return (
    <div
      className="w-0.5 flex-1 min-h-4"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, #cbd5e1 0px, #cbd5e1 4px, transparent 4px, transparent 8px)",
        backgroundPosition: "center",
        backgroundRepeat: "repeat-y",
        backgroundSize: "2px 8px",
      }}
    />
  );
}

const SPEED = 0.00006;
const DWELL_DURATION = 2000;

const TrackDelivery = () => {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");

  const [anim, setAnim] = useState<AnimPhase>({
    phase: "traveling",
    toIdx: 1,
    progress: 0,
  });

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const animRef = useRef<AnimPhase>(anim);
  const dwellStartRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (time: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;
      const cur = animRef.current;

      if (cur.phase === "traveling") {
        const nextProgress = cur.progress + SPEED * delta;
        if (nextProgress >= 1) {
          const next: AnimPhase = { phase: "dwelling", atIdx: cur.toIdx };
          animRef.current = next;
          setAnim(next);
          dwellStartRef.current = time;
        } else {
          const next: AnimPhase = { ...cur, progress: nextProgress };
          animRef.current = next;
          setAnim(next);
        }
      } else if (cur.phase === "dwelling") {
        if (dwellStartRef.current === null) dwellStartRef.current = time;
        if (time - dwellStartRef.current >= DWELL_DURATION) {
          const nextToIdx = cur.atIdx + 1;
          if (nextToIdx < ALL_WAYPOINTS.length) {
            const next: AnimPhase = {
              phase: "traveling",
              toIdx: nextToIdx,
              progress: 0,
            };
            animRef.current = next;
            setAnim(next);
            dwellStartRef.current = null;
            lastTimeRef.current = null;
          } else {
            return;
          }
        }
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const currentStopIndex = anim.phase === "traveling" ? anim.toIdx : anim.atIdx;
  const progress = anim.phase === "traveling" ? anim.progress : 1;

  const returnDepotStatus = getDeliveryStatus(
    STOPS.length + 1,
    anim,
    TOTAL_WAYPOINTS
  );
  const trackStops: TrackStop[] = [
    ...STOPS.map((stop, idx) => {
      const waypointIdx = idx + 1;
      const deliveryStatus = getDeliveryStatus(
        waypointIdx,
        anim,
        TOTAL_WAYPOINTS
      );
      const status: TrackStop["status"] =
        deliveryStatus === "Completed"
          ? "completed"
          : deliveryStatus === "Delayed"
            ? "current"
            : "upcoming";
      return { id: stop.id, name: stop.name, position: stop.position, status };
    }),
    {
      id: RETURN_DEPOT.id,
      name: RETURN_DEPOT.name,
      position: RETURN_DEPOT.position,
      status: (returnDepotStatus === "Completed"
        ? "completed"
        : returnDepotStatus === "Delayed"
          ? "current"
          : "upcoming") as TrackStop["status"],
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <HeaderCard
        title="Track Delivery"
        subtitle={key || "—"}
        rightComponent={<StatusBadge status="On Process" size="text-md" />}
      />

      <div
        className="relative overflow-hidden rounded-xl border border-border"
        style={{ height: "calc(100vh - 220px)", minHeight: 520 }}
      >
        <div className="absolute inset-0">
          <TrackDeliveryMap
            stops={trackStops}
            depot={DEPOT}
            currentStopIndex={currentStopIndex}
            progress={progress}
          />
        </div>

        <div
          className="absolute bottom-0 right-0 top-5 z-1000 flex w-[25%] h-[75vh] flex-col bg-background shadow-xl rounded-xl"
          style={{ borderLeft: "1px solid var(--color-border)" }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="bg-success/20 p-2 rounded-md">
                <Car01 className="text-success" />
              </div>
              <div>
                <p className="text-xl font-bold text-dark-gray">
                  {VEHICLE.plate}
                </p>
                <p className="text-xs text-light-gray">{VEHICLE.type}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-medium text-success border border-success">
              <span className="size-1.5 rounded-full bg-success" />
              Moving
            </span>
          </div>

          <div className="flex items-center gap-3 mx-5 rounded-sm shadow-sm px-5 py-4">
            <DriverAvatar name={DRIVER.name} />
            <p className="text-sm font-semibold text-dark-gray">
              {DRIVER.name}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mx-5 py-4">
            <div className="flex items-center gap-2 p-2 rounded-sm bg-second-bg">
              <Route className="w-4 h-4 text-primary shrink-0" />
              <div>
                <p className="text-xs text-light-gray">Total Trip</p>
                <p className="text-sm font-semibold text-dark-gray">
                  {STATS.totalTrip}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-sm bg-second-bg">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <div>
                <p className="text-xs text-light-gray">Estimated Time</p>
                <p className="text-sm font-semibold text-dark-gray">
                  {STATS.estimatedTime}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3">
            <div className="flex items-stretch gap-3">
              <div className="flex flex-col items-center w-7 shrink-0 pt-3">
                <TimelineDot status="depot" />
                <VerticalLine completed={true} />
              </div>
              <div className="flex-1 mb-1">
                <div className="rounded-xl border border-info bg-info/10 px-3 py-3 flex items-center gap-3">
                  <div className="bg-info/10 p-2 rounded-full flex items-center justify-center">
                    <Flag02 className="text-info w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-info">
                      Logistic Jakarta Pusat
                    </p>
                    <p className="text-xs text-light-gray">
                      Tue, 10 Feb 2026 | 09:13
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {STOPS.map((stop, idx) => {
              const waypointIdx = idx + 1;
              const status = getDeliveryStatus(
                waypointIdx,
                anim,
                TOTAL_WAYPOINTS
              );

              const prevStatus =
                idx > 0
                  ? getDeliveryStatus(idx, anim, TOTAL_WAYPOINTS)
                  : "Completed";
              const lineAboveCompleted =
                prevStatus === "Completed" && status === "Completed";
              const showTruck = status === "Delayed";

              const cardStyle =
                status === "Delayed"
                  ? "border-warning/30 bg-warning/5"
                  : "border-border bg-white";

              return (
                <div key={stop.id} className="flex items-stretch gap-3">
                  <div className="flex flex-col items-center w-7 shrink-0">
                    {showTruck ? (
                      <div className="flex flex-col items-center w-full">
                        <VerticalLine completed={true} />
                        <div className="py-0.5">
                          <img
                            src="/images/truck.png"
                            alt="truck"
                            className="w-5 h-auto"
                            style={{ transform: "rotate(180deg)" }}
                          />
                        </div>
                        <VerticalLine completed={false} dashed />
                      </div>
                    ) : (
                      <VerticalLine completed={lineAboveCompleted} />
                    )}
                    <TimelineDot status={status} />
                    <VerticalLine completed={status === "Completed"} />
                  </div>

                  <div
                    className={`flex-1 mb-1 rounded-xl border ${cardStyle} px-3 py-3 flex gap-3`}
                  >
                    <div className="bg-primary/10 p-2 w-8 h-8 rounded-full flex items-center justify-center">
                      <Building02 className="text-primary w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-dark-gray truncate">
                        {stop.name}
                      </p>
                      <p className="mt-0.5 text-xs text-light-gray">
                        ETA: {stop.eta}
                      </p>
                      <div className="mt-1 flex flex-col gap-0.5 text-xs text-light-gray">
                        <span>
                          Estimated Trip Distance: {stop.tripDistance}
                        </span>
                        <span>Estimated Loading Time: {stop.loadingTime}</span>
                      </div>
                      <div className="mt-2">
                        <DeliveryStatusBadge status={status} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {(() => {
              const returnDepotWaypointIdx = STOPS.length + 1;
              const status = getDeliveryStatus(
                returnDepotWaypointIdx,
                anim,
                TOTAL_WAYPOINTS
              );

              const prevStatus = getDeliveryStatus(
                STOPS.length,
                anim,
                TOTAL_WAYPOINTS
              );
              const lineAboveCompleted =
                prevStatus === "Completed" && status === "Completed";
              const showTruck = status === "Delayed";

              return (
                <div className="flex items-stretch gap-3">
                  <div className="flex flex-col items-center w-7 shrink-0 pb-3">
                    {showTruck ? (
                      <div className="flex flex-col items-center w-full">
                        <VerticalLine completed={true} />
                        <div className="py-0.5">
                          <img
                            src="/images/truck.png"
                            alt="truck"
                            className="w-5 h-auto"
                            style={{ transform: "rotate(180deg)" }}
                          />
                        </div>
                        <VerticalLine completed={false} dashed />
                      </div>
                    ) : (
                      <VerticalLine completed={lineAboveCompleted} />
                    )}
                    <TimelineDot
                      status={status === "Completed" ? "depot" : status}
                    />
                    {/* No line below last item */}
                  </div>

                  <div
                    className={`flex-1 mb-1 rounded-xl border border-success bg-success/10 px-3 py-3 flex gap-3`}
                  >
                    <div className="bg-success/10 p-2 w-8 h-8 rounded-full flex items-center justify-center">
                      <Flag02 className="text-success w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-success">
                        {RETURN_DEPOT.name}
                      </p>
                      <p className="mt-0.5 text-xs text-light-gray">
                        ETA: {RETURN_DEPOT.eta}
                      </p>
                      <div className="mt-1 flex flex-col gap-0.5 text-xs text-light-gray">
                        <span>
                          Estimated Trip Distance: {RETURN_DEPOT.tripDistance}
                        </span>
                        <span>
                          Estimated Loading Time: {RETURN_DEPOT.loadingTime}
                        </span>
                      </div>
                      <div className="mt-2">
                        <DeliveryStatusBadge status={status} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackDelivery;
