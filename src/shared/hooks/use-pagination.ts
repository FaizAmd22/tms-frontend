import { useState, useMemo } from "react";

interface UsePaginationProps<T> {
  data: T[];
  pageSize?: number;
}

export function usePagination<T>({
  data,
  pageSize = 10,
}: UsePaginationProps<T>) {
  const [current, setCurrent] = useState(1);

  const total = data.length;

  const paginatedData = useMemo(() => {
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    return data.slice(start, end);
  }, [data, current, pageSize]);

  const resetPage = () => setCurrent(1);

  return {
    current,
    pageSize,
    total,
    setCurrent,
    paginatedData,
    resetPage,
  };
}