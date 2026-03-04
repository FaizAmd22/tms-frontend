export type OrderStatus = "Pending" | "On Process" | "Completed";

export interface DeliveryOrder {
  id: string;
  orderId: string;
  createdDate: string;
  createdTime: string;
  assignedVehicle: string;
  driver: string;
  status: OrderStatus;
}
