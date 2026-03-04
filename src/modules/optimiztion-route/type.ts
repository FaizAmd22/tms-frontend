export interface DeliveryStop {
    id: number;
    name: string;
    type: "start" | "destination" | "stop";
    position: [number, number];
}

export interface CostDetail {
    fuelCost: number;
    fuelRate: number;
    distance: number;
    tollCost: number;
}

export interface ComputedStopStats {
    eta: string;
    tripDistance: string;
    tripDuration: string;
}

export interface DestinationCardProps {
    stop: DeliveryStop;
    index: number;
    stats?: ComputedStopStats;
}

export interface RouteStop {
    id: number;
    name: string;
    position: [number, number];
    type: "start" | "destination" | "stop";
}

export interface RouteLeg {
    distance: number;
    duration: number;
}

export interface RouteData {
    legs: RouteLeg[];
    totalDistance: number;
    totalDuration: number;
}

export interface OptimizationRouteMapProps {
    stops?: RouteStop[];
    center?: [number, number];
    zoom?: number;
    onRouteData?: (data: RouteData) => void;
}