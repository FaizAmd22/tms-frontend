export async function fetchOSRMTrip(waypoints: [number, number][]): Promise<{
  orderedIndices: number[];
  totalDistance: number;
  totalDuration: number;
}> {
  const coords = waypoints.map(([lat, lng]) => `${lng},${lat}`).join(";");
  const url = `https://router.project-osrm.org/trip/v1/driving/${coords}?source=first&roundtrip=true&geometries=geojson`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("OSRM trip request failed");

  const data = await res.json();
  if (data.code !== "Ok" || !data.trips?.[0]) throw new Error("No trip found");

  const orderedIndices = new Array<number>(data.waypoints.length);
  data.waypoints.forEach(
    (wp: { waypoint_index: number }, inputIndex: number) => {
      orderedIndices[wp.waypoint_index] = inputIndex;
    }
  );

  return {
    orderedIndices,
    totalDistance: data.trips[0].distance,
    totalDuration: data.trips[0].duration,
  };
}
