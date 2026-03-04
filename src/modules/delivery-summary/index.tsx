"use client";

import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import StatusBadge from "@/modules/delivery-tracker/components/status-badge";
import HeaderCard from "@/shared/components/header-card";
import { useSearchParams } from "next/navigation";
import { DeliveryRecord } from "@/modules/delivery-summary/type";
import SummaryData from "@/modules/delivery-summary/mock-data/summary-data.json";
import { usePagination } from "@/shared/hooks/use-pagination";
import AppPagination from "@/shared/components/app-pagination";

const mockData: DeliveryRecord[] = SummaryData as DeliveryRecord[];

const allData: DeliveryRecord[] = Array.from({ length: 245 }, (_, i) => {
  const base = mockData[i % mockData.length];
  return { ...base, no: i + 1, destination: `Toko ${i + 1}` };
});

function OnTimeStatusBadge({ status }: { status: "On Time" | "Late" }) {
  const isOnTime = status === "On Time";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border text-xs font-medium ${
        isOnTime
          ? "bg-success/15 text-success border-success"
          : "bg-primary/15 text-error border-error"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          isOnTime ? "bg-success" : "bg-error"
        }`}
      />
      {status}
    </span>
  );
}

const columns: ColumnsType<DeliveryRecord> = [
  {
    title: "No",
    dataIndex: "no",
    key: "no",
    width: 80,
    sorter: (a, b) => a.no - b.no,
    render: (val: number) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: "Destination",
    dataIndex: "destination",
    key: "destination",
    sorter: (a, b) => a.destination.localeCompare(b.destination),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: "Estimated Arrived Time",
    dataIndex: "estimatedArrivedTime",
    key: "estimatedArrivedTime",
    sorter: (a, b) =>
      a.estimatedArrivedTime.localeCompare(b.estimatedArrivedTime),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: "Actual Arrived Time",
    dataIndex: "actualArrivedTime",
    key: "actualArrivedTime",
    sorter: (a, b) => a.actualArrivedTime.localeCompare(b.actualArrivedTime),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: "On-Time Status",
    dataIndex: "onTimeStatus",
    key: "onTimeStatus",
    sorter: (a, b) => a.onTimeStatus.localeCompare(b.onTimeStatus),
    render: (val: "On Time" | "Late") => <OnTimeStatusBadge status={val} />,
  },
];

const DeliverySummary = () => {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");
  const licensePlate = searchParams.get("plate");
  const driverName = searchParams.get("name");
  const subtitle = `${key} - ${licensePlate} - ${driverName}`;

  const { current, pageSize, total, setCurrent, paginatedData } = usePagination(
    {
      data: allData,
      pageSize: 8,
    }
  );

  return (
    <div className="flex flex-col gap-4">
      <HeaderCard
        title="Delivery Summary"
        subtitle={subtitle}
        rightComponent={<StatusBadge status="Completed" size="text-md" />}
      />

      <div className="rounded-xl border border-border bg-background p-5">
        <p className="mb-4 text-xl font-semibold text-dark-gray">
          Delivery List
        </p>

        <Table<DeliveryRecord>
          key={"delivery-summary-table"}
          columns={columns}
          dataSource={paginatedData}
          rowKey="no"
          pagination={false}
          className="delivery-summary-table"
        />

        <AppPagination
          current={current}
          pageSize={pageSize}
          total={total}
          onChange={setCurrent}
        />
      </div>
    </div>
  );
};

export default DeliverySummary;
