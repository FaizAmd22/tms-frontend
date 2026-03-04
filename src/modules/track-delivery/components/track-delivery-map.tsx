/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface TrackStop {
  id: number;
  name: string;
  position: [number, number];
  status: "completed" | "current" | "upcoming";
}

interface TrackDeliveryMapProps {
  stops: TrackStop[];
  depot: [number, number];
  currentStopIndex: number;
  progress: number;
}

const TRUCK_IMG = "/images/truck.png";

function calculateBearing(
  from: [number, number],
  to: [number, number]
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const lat1 = toRad(from[0]);
  const lat2 = toRad(to[0]);
  const dLng = toRad(to[1] - from[1]);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function createTruckIcon(bearing: number) {
  const html = `
    <div style="
      width:32px;height:72px;
      display:flex;align-items:center;justify-content:center;
      transform:rotate(${bearing}deg);
      transform-origin:center center;
    ">
      <img src="${TRUCK_IMG}" style="width:26px;height:64px;" />
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [32, 72],
    iconAnchor: [16, 36],
  });
}

function createStopIcon(status: TrackStop["status"], label: string) {
  const colors = {
    completed: "var(--color-success)",
    current: "var(--color-warning)",
    upcoming: "var(--color-muted)",
  };
  const color = colors[status];
  const html = `
    <div style="width:28px;height:36px;display:flex;flex-direction:column;align-items:center;">
      <div style="
        width:28px;height:28px;background:${color};
        border:2px solid white;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);box-shadow:0 2px 6px rgba(0,0,0,0.25);
        display:flex;align-items:center;justify-content:center;">
        <span style="transform:rotate(45deg);color:white;font-size:10px;
          font-weight:700;font-family:sans-serif;">${label}</span>
      </div>
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [28, 36],
    iconAnchor: [14, 36],
  });
}

function createDepotStartIcon() {
  const html = `
    <div style="width:28px;height:36px;display:flex;flex-direction:column;align-items:center;">
      <div style="
        width:28px;height:28px;background:var(--color-info);
        border:2px solid white;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);box-shadow:0 2px 6px rgba(0,0,0,0.25);
        display:flex;align-items:center;justify-content:center;">
        <span style="transform:rotate(45deg);color:white;font-size:10px;
          font-weight:700;font-family:sans-serif;">D</span>
      </div>
    </div>`;
  return L.divIcon({
    html,
    className: "",
    iconSize: [28, 36],
    iconAnchor: [14, 36],
  });
}

function interpolatePosition(
  coords: [number, number][],
  t: number
): { position: [number, number]; bearing: number } {
  if (!coords.length) return { position: [0, 0], bearing: 0 };
  if (coords.length === 1) return { position: coords[0], bearing: 0 };
  if (t <= 0)
    return {
      position: coords[0],
      bearing: calculateBearing(coords[0], coords[1]),
    };
  if (t >= 1)
    return {
      position: coords[coords.length - 1],
      bearing: calculateBearing(
        coords[coords.length - 2],
        coords[coords.length - 1]
      ),
    };

  let totalLen = 0;
  const segLengths: number[] = [];
  for (let i = 1; i < coords.length; i++) {
    const dx = coords[i][0] - coords[i - 1][0];
    const dy = coords[i][1] - coords[i - 1][1];
    segLengths.push(Math.sqrt(dx * dx + dy * dy));
    totalLen += segLengths[segLengths.length - 1];
  }

  const target = t * totalLen;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i++) {
    if (acc + segLengths[i] >= target) {
      const segT = (target - acc) / segLengths[i];
      const lat = coords[i][0] + segT * (coords[i + 1][0] - coords[i][0]);
      const lng = coords[i][1] + segT * (coords[i + 1][1] - coords[i][1]);
      return {
        position: [lat, lng],
        bearing: calculateBearing(coords[i], coords[i + 1]),
      };
    }
    acc += segLengths[i];
  }

  return {
    position: coords[coords.length - 1],
    bearing: calculateBearing(
      coords[coords.length - 2],
      coords[coords.length - 1]
    ),
  };
}

function AutoCenter({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (!position) return;
    const move = () =>
      map.setView(position, 15, { animate: true, duration: 0.5 });
    if ((map as any)._loaded) {
      move();
    } else {
      map.whenReady(move);
    }
  }, [map, position]);
  return null;
}

function findClosestIndexFrom(
  coords: [number, number][],
  target: [number, number],
  searchFrom: number
): number {
  let minDist = Infinity;
  let minIdx = searchFrom;
  for (let i = searchFrom; i < coords.length; i++) {
    const d = (coords[i][0] - target[0]) ** 2 + (coords[i][1] - target[1]) ** 2;
    if (d < minDist) {
      minDist = d;
      minIdx = i;
    }
  }
  return minIdx;
}

function findClosestIndex(
  coords: [number, number][],
  target: [number, number]
): number {
  return findClosestIndexFrom(coords, target, 0);
}

async function fetchRoute(
  waypoints: [number, number][]
): Promise<[number, number][]> {
  try {
    const coords = waypoints.map(([lat, lng]) => `${lng},${lat}`).join(";");
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`
    );
    const data = await res.json();
    if (data.code === "Ok") {
      return data.routes[0].geometry.coordinates.map(
        ([lng, lat]: [number, number]) => [lat, lng] as [number, number]
      );
    }
  } catch {}
  return waypoints;
}

const TrackDeliveryMap = ({
  stops,
  depot,
  currentStopIndex,
  progress,
}: TrackDeliveryMapProps) => {
  const [fullRoute, setFullRoute] = useState<[number, number][]>([]);
  const [segmentBreaks, setSegmentBreaks] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const mapKeyRef = useRef(`map-${Math.random().toString(36).slice(2)}`);
  const mapKey = mapKeyRef.current;

  useEffect(() => {
    const t = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  const allWaypoints: [number, number][] = [
    depot,
    ...stops.map((s) => s.position),
  ];

  useEffect(() => {
    if (allWaypoints.length < 2) return;
    fetchRoute(allWaypoints).then((coords) => {
      setFullRoute(coords);
      const breaks: number[] = [];
      let cursor = 0;
      for (const wp of allWaypoints) {
        const idx = findClosestIndexFrom(coords, wp, cursor);
        breaks.push(idx);
        cursor = idx;
      }
      setSegmentBreaks(breaks);
    });
  }, []);

  const truckData: { pos: [number, number]; bearing: number } | null = (() => {
    if (!fullRoute.length || segmentBreaks.length < 2) return null;
    const fromIdx = currentStopIndex - 1;
    const toIdx = currentStopIndex;
    const fromBreak = segmentBreaks[fromIdx] ?? 0;
    const toBreak = segmentBreaks[toIdx] ?? fullRoute.length - 1;
    const segment = fullRoute.slice(fromBreak, toBreak + 1);
    if (segment.length === 0) {
      const fallback = allWaypoints[toIdx] ?? null;
      return fallback ? { pos: fallback, bearing: 0 } : null;
    }
    const result = interpolatePosition(segment, progress);
    return { pos: result.position, bearing: result.bearing };
  })();

  const truckPos = truckData?.pos ?? null;
  const truckBearing = truckData?.bearing ?? 0;

  const completedRoute: [number, number][] = (() => {
    if (!fullRoute.length || !truckPos || segmentBreaks.length < 2) return [];
    const fromBreak = segmentBreaks[currentStopIndex - 1] ?? 0;
    const toBreak = segmentBreaks[currentStopIndex] ?? fullRoute.length - 1;
    const currentSegment = fullRoute.slice(fromBreak, toBreak + 1);
    const splitIdx = findClosestIndex(currentSegment, truckPos);
    const absoluteSplitIdx = fromBreak + splitIdx;
    return [...fullRoute.slice(0, absoluteSplitIdx + 1), truckPos];
  })();

  const remainingRoute: [number, number][] = (() => {
    if (!fullRoute.length || !truckPos) return fullRoute;
    const fromBreak = segmentBreaks[currentStopIndex - 1] ?? 0;
    const toBreak = segmentBreaks[currentStopIndex] ?? fullRoute.length - 1;
    const currentSegment = fullRoute.slice(fromBreak, toBreak + 1);
    const splitIdx = findClosestIndex(currentSegment, truckPos);
    const absoluteSplitIdx = fromBreak + splitIdx;
    return [truckPos, ...fullRoute.slice(absoluteSplitIdx + 1)];
  })();

  const regularStops = stops.slice(0, stops.length - 1);
  const returnDepotStop = stops[stops.length - 1];

  return (
    <div className="relative h-full w-full">
      {isMounted && (
        <MapContainer
          key={mapKey}
          center={depot}
          zoom={14}
          style={{ width: "100%", height: "100%" }}
          zoomControl={false}
        >
          <AutoCenter position={truckPos} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {completedRoute.length > 1 && (
            <Polyline
              positions={completedRoute}
              pathOptions={{
                color: "var(--color-muted)",
                weight: 4,
                opacity: 0.8,
              }}
            />
          )}

          {remainingRoute.length > 1 && (
            <Polyline
              positions={remainingRoute}
              pathOptions={{
                color: "var(--color-success)",
                weight: 4,
                opacity: 0.9,
              }}
            />
          )}

          <Marker position={depot} icon={createDepotStartIcon()} />

          {regularStops.map((stop, idx) => (
            <Marker
              key={`${stop.id}-${stop.status}`}
              position={stop.position}
              icon={createStopIcon(stop.status, String(idx + 1))}
            />
          ))}

          {returnDepotStop && (
            <Marker
              key={`return-depot-${returnDepotStop.status}`}
              position={returnDepotStop.position}
              icon={createDepotStartIcon()}
            />
          )}

          {truckPos && (
            <Marker
              key={`truck-${Math.round(truckBearing)}`}
              position={truckPos}
              icon={createTruckIcon(truckBearing)}
            />
          )}
        </MapContainer>
      )}
    </div>
  );
};

export default TrackDeliveryMap;
