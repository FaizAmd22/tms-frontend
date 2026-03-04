import { RouteLeg } from "../type";

export async function fetchOSRMRoute(waypoints: [number, number][]): Promise<{
  coords: [number, number][];
  legs: RouteLeg[];
  totalDistance: number;
  totalDuration: number;
}> {
  const coords = waypoints.map(([lat, lng]) => `${lng},${lat}`).join(";");
  const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson&steps=false`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("OSRM request failed");

  const data = await res.json();
  if (data.code !== "Ok" || !data.routes?.[0])
    throw new Error("No route found");

  const route = data.routes[0];
  const routeCoords: [number, number][] = route.geometry.coordinates.map(
    ([lng, lat]: [number, number]) => [lat, lng] as [number, number]
  );
  const legs: RouteLeg[] = route.legs.map(
    (leg: { distance: number; duration: number }) => ({
      distance: leg.distance,
      duration: leg.duration,
    })
  );

  return {
    coords: routeCoords,
    legs,
    totalDistance: route.distance,
    totalDuration: route.duration,
  };
}
