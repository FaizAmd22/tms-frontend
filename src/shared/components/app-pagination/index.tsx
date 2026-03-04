import { Pagination, ConfigProvider } from "antd";

interface AppPaginationProps {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

const AppPagination = ({
  current,
  pageSize,
  total,
  onChange,
}: AppPaginationProps) => {
  return (
    <div className="mt-4 flex items-center justify-between">
      <span className="text-xs text-light-gray">
        Showing{" "}
        <span className="font-medium text-foreground">
          {Math.min(current * pageSize, total)}
        </span>{" "}
        of <span className="font-medium text-foreground">{total}</span> results
      </span>

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#CF4747",
          },
        }}
      >
        <Pagination
          current={current}
          pageSize={pageSize}
          total={total}
          showSizeChanger={false}
          onChange={onChange}
        />
      </ConfigProvider>
    </div>
  );
};

export default AppPagination;
