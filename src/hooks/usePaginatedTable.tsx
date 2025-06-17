// hooks/usePaginatedTable.ts
import { useEffect, useState } from 'react';
import useAdvanceTable from './useAdvanceTable';

interface UsePaginatedTableProps<T> {
  fetchApi: (page: number, perPage: number) => Promise<{ data: T[]; total: number }>;
  columns: any[];
  pageSize?: number;
  manualPagination?: boolean;
  enableSorting?: boolean;
  enableSelection?: boolean;
}

const usePaginatedTable = <T,>({
  fetchApi,
  columns,
  pageSize = 10,
  manualPagination = true,
  enableSorting = true,
  enableSelection = true,
}: UsePaginatedTableProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchApi(currentPage, pageSize);
      setData(result.data);
      setTotalCount(result.total);
    };

    loadData();
  }, [currentPage, pageSize]);

  const table = useAdvanceTable({
    data,
    columns,
    pageSize,
    pageCount: Math.ceil(totalCount / pageSize),
    pagination: true,
    sortable: enableSorting,
    selection: enableSelection,
    manualPagination,
    state: {
      pagination: {
        pageIndex: currentPage - 1,
        pageSize: pageSize,
      },
    },
    onPaginationChange: (updater: any) => {
      let newPagination;
      if (typeof updater === 'function') {
        newPagination = updater({
          pageIndex: currentPage - 1,
          pageSize,
        });
      } else {
        newPagination = updater;
      }
      setCurrentPage(newPagination.pageIndex + 1);
    },
  });

  return {
    table,
    currentPage,
    totalCount,
    data,
    setCurrentPage,
  };
};

export default usePaginatedTable;
