export interface DeliveryRecord {
    no: number;
    destination: string;
    estimatedArrivedTime: string;
    actualArrivedTime: string;
    onTimeStatus: "On Time" | "Late";
}