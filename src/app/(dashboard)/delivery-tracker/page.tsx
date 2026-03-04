/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CheckCircle, Clock, Package } from "@untitledui/icons";
import DataTable from "@/modules/delivery-tracker/mock-data/table-data.json";
import HeaderCard from "@/shared/components/header-card";
import { DeliveryOrder, OrderStatus } from "@/modules/delivery-tracker/types";
import StatusBadge from "@/modules/delivery-tracker/components/status-badge";
import StatCard from "@/modules/delivery-tracker/components/stat-card";
import SearchComponent from "@/shared/components/search-component";
import ActionButtons from "@/modules/delivery-tracker/components/action-buttons";
import { usePagination } from "@/shared/hooks/use-pagination";
import AppPagination from "@/shared/components/app-pagination";

const mockData: DeliveryOrder[] = DataTable as DeliveryOrder[];

const columns: ColumnsType<DeliveryOrder> = [
  {
    title: <p className="text-dark-gray">Order ID</p>,
    dataIndex: "orderId",
    key: "orderId",
    sorter: (a, b) => a.orderId.localeCompare(b.orderId),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: <p className="text-dark-gray">Created Date</p>,
    key: "createdDate",
    sorter: (a, b) => a.createdDate.localeCompare(b.createdDate),
    render: (_, record) => (
      <span className="text-sm font-semibold text-dark-gray">
        {record.createdDate}&nbsp;&nbsp;{record.createdTime}
      </span>
    ),
  },
  {
    title: <p className="text-dark-gray">Assigned Vehicle</p>,
    dataIndex: "assignedVehicle",
    key: "assignedVehicle",
    sorter: (a, b) => a.assignedVehicle.localeCompare(b.assignedVehicle),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: <p className="text-dark-gray">Driver</p>,
    dataIndex: "driver",
    key: "driver",
    sorter: (a, b) => a.driver.localeCompare(b.driver),
    render: (val: string) => (
      <span className="text-sm font-semibold text-dark-gray">{val}</span>
    ),
  },
  {
    title: <p className="text-dark-gray">Order Status</p>,
    dataIndex: "status",
    key: "status",
    sorter: (a, b) => a.status.localeCompare(b.status),
    render: (val: OrderStatus) => <StatusBadge status={val} />,
  },
  {
    title: "Action",
    key: "action",
    render: (_, record) => <ActionButtons record={record} />,
  },
];

const DeliveryTracker = () => {
  const [search, setSearch] = useState("");

  const filteredData = mockData.filter(
    (row) =>
      row.orderId.toLowerCase().includes(search.toLowerCase()) ||
      row.driver.toLowerCase().includes(search.toLowerCase()) ||
      row.assignedVehicle.toLowerCase().includes(search.toLowerCase())
  );

  const { current, pageSize, total, setCurrent, resetPage } = usePagination({
    data: filteredData,
    pageSize: 10,
  });

  useEffect(() => {
    resetPage();
  }, [search]);

  const totalOrder = mockData.length;
  const completedOrder = mockData.filter(
    (d) => d.status === "Completed"
  ).length;
  const onProcessOrder = mockData.filter(
    (d) => d.status === "On Process"
  ).length;

  return (
    <div className="flex flex-col gap-3">
      <HeaderCard
        title="Delivery Tracker"
        subtitle="Manage and track all delivery orders"
      />

      <div className="flex gap-4">
        <StatCard
          title="Total Order"
          value={totalOrder}
          trend={5}
          iconBg="bg-info/10"
          icon={<Package className="text-info" />}
        />
        <StatCard
          title="Completed Order"
          value={completedOrder}
          trend={-5}
          iconBg="bg-success/10"
          icon={<CheckCircle className="text-success" />}
        />
        <StatCard
          title="On Process"
          value={onProcessOrder}
          trend={5}
          iconBg="bg-warning/10"
          icon={<Clock className="text-warning" />}
        />
      </div>

      <div className="rounded-xl shadow-xs bg-background">
        <SearchComponent
          value={search}
          onChange={setSearch}
          placeholder="Search Order ID ..."
        />
      </div>

      <div className="rounded-xl shadow-xs bg-background p-5">
        <Table
          key={"delivery-table"}
          dataSource={filteredData}
          columns={columns}
          rowKey="no"
          pagination={false}
          size="middle"
          className="delivery-table"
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

export default DeliveryTracker;
