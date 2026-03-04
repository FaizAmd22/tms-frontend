import { useRouter } from "next/navigation";
import { DeliveryOrder, OrderStatus } from "../types";
import { Dropdown, MenuProps } from "antd";
import { DotsHorizontal, File02, MarkerPin04, Route } from "@untitledui/icons";

const ActionButtons = ({ record }: { record: DeliveryOrder }) => {
  const router = useRouter();

  const actionMenuItems: Record<OrderStatus, MenuProps["items"]> = {
    Pending: [
      {
        key: "optimize",
        label: "Set Optimization Route",
        icon: <Route />,
        onClick: () =>
          router.push(
            `/delivery-tracker/optimization-route?key=${record.orderId}`
          ),
      },
    ],
    "On Process": [
      {
        key: "track",
        label: "Track Delivery",
        icon: <MarkerPin04 />,
        onClick: () =>
          router.push(`/delivery-tracker/track-delivery?key=${record.orderId}`),
      },
    ],
    Completed: [
      {
        key: "summary",
        label: "View Delivery Summary",
        icon: <File02 />,
        onClick: () =>
          router.push(
            `/delivery-tracker/delivery-summary?key=${record.orderId}&plate=${record.assignedVehicle}&name=${record.driver}`
          ),
      },
    ],
  };

  return (
    <Dropdown
      trigger={["click"]}
      menu={{ items: actionMenuItems[record.status] }}
      placement="bottomRight"
    >
      <button className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-surface">
        <DotsHorizontal className="text-base" />
      </button>
    </Dropdown>
  );
};

export default ActionButtons;
