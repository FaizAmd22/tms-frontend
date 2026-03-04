import { OrderStatus } from "../types";

const statusConfig: Record<
  OrderStatus,
  {
    dot: string;
    bg: string;
    text: string;
    label: string;
    border: string;
  }
> = {
  Pending: {
    dot: "bg-info",
    bg: "bg-info/10",
    text: "text-info",
    label: "Pending",
    border: "border-info",
  },
  "On Process": {
    dot: "bg-warning",
    bg: "bg-warning/10",
    text: "text-warning",
    label: "On Process",
    border: "border-warning",
  },
  Completed: {
    dot: "bg-success",
    bg: "bg-success/10",
    text: "text-success",
    label: "Completed",
    border: "border-success",
  },
};

const StatusBadge = ({
  status,
  size = "text-xs",
}: {
  status: OrderStatus;
  size?: "text-xs" | "text-md" | "text-lg";
}) => {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium border ${size} ${config.border} ${config.bg} ${config.text}`}
    >
      <span className={`size-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
};

export default StatusBadge;
