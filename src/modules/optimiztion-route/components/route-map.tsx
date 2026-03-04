/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { OptimizationRouteMapProps } from "../type";
import { isSamePosition, offsetPosition } from "../utils";
import { fetchOSRMRoute } from "../hooks/fetch-osrm-route";
import {
  createEndIcon,
  createNumberedIcon,
  createStartIcon,
} from "../utils/marker";

function FixLeafletIcons() {
  const map = useMap();
  useEffect(() => {
    void map;
  }, [map]);
  return null;
}

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  const fitted = useRef(false);

  useMapEvents({
    load: () => {
      if (!fitted.current && positions.length > 1) {
        fitted.current = true;
        map.fitBounds(L.latLngBounds(positions), { padding: [60, 60] });
      }
    },
  });

  useEffect(() => {
    if (fitted.current || positions.length <= 1) return;
    map.whenReady(() => {
      try {
        fitted.current = true;
        map.fitBounds(L.latLngBounds(positions), { padding: [60, 60] });
      } catch {}
    });
  }, []);

  return null;
}

const OptimizationRouteMap = ({
  stops = [],
  center = [-6.1754, 106.8272],
  zoom = 13,
  onRouteData,
}: OptimizationRouteMapProps) => {
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);
  const [isLoadingRoute, setIsLoadingRoute] = useState(true);
  const [mapKey] = useState(`map-${Math.random().toString(36).slice(2)}`);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const stopPositions = stops.map((s) => s.position);
  const startStop = stops.find((s) => s.type === "start");
  const endStop = stops.find((s) => s.type === "stop");
  const destinationStops = stops.filter((s) => s.type === "destination");

  const startPos: [number, number] = startStop?.position ?? stops[0]?.position;
  const rawEndPos: [number, number] = endStop?.position ?? startPos;
  const endPos: [number, number] = isSamePosition(startPos, rawEndPos)
    ? offsetPosition(rawEndPos)
    : rawEndPos;

  useEffect(() => {
    if (stops.length < 2) {
      setIsLoadingRoute(false);
      return;
    }

    let cancelled = false;

    fetchOSRMRoute(stopPositions)
      .then(({ coords, legs, totalDistance, totalDuration }) => {
        if (cancelled) return;
        setRouteCoords(coords);
        onRouteData?.({ legs, totalDistance, totalDuration });
      })
      .catch((err) => {
        console.error("OSRM failed, fallback:", err);
        if (!cancelled) setRouteCoords(stopPositions);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingRoute(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      {isLoadingRoute && (
        <div className="absolute inset-0 z-500 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md">
            <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-xs font-medium text-foreground">
              Calculating route...
            </span>
          </div>
        </div>
      )}

      {isMounted && (
        <MapContainer
          key={mapKey}
          center={center}
          zoom={zoom}
          style={{ width: "100%", height: "100%" }}
          zoomControl={false}
        >
          <FixLeafletIcons />
          <FitBounds positions={stopPositions} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />

          {routeCoords.length > 1 && (
            <>
              <Polyline
                positions={routeCoords}
                pathOptions={{ color: "#16a34a", weight: 7, opacity: 0.25 }}
              />
              <Polyline
                positions={routeCoords}
                pathOptions={{ color: "#22c55e", weight: 4, opacity: 0.95 }}
              />
            </>
          )}

          {destinationStops.map((stop, idx) => (
            <Marker
              key={stop.id}
              position={stop.position}
              icon={createNumberedIcon(String(idx + 1))}
            />
          ))}

          {startPos && <Marker position={startPos} icon={createStartIcon()} />}
          {endPos && <Marker position={endPos} icon={createEndIcon()} />}
        </MapContainer>
      )}
    </div>
  );
};

export default OptimizationRouteMap;
