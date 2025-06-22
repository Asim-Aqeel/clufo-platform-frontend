import { useEffect, useState, useCallback } from 'react';
import useAdvanceTable from './useAdvanceTable';
import { SortingState } from '@tanstack/react-table';

interface UsePaginatedTableProps<T> {
  fetchApi: (page: number, perPage: number, sortBy?: string, order?: 'asc' | 'desc') => Promise<{ data: T[]; total: number }>;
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
  const [sorting, setSorting] = useState<SortingState>([]);

  const loadData = useCallback(async () => {
    let sortBy: string | undefined;
    let order: 'asc' | 'desc' | undefined;

    if (sorting.length > 0) {
      sortBy = sorting[0].id.split('_')[1];
      order = sorting[0].desc ? 'desc' : 'asc';
    }

    const result = await fetchApi(currentPage, pageSize, sortBy, order);
    console.warn(result,"&&&&&&&&&&&&&&&&&&&77")
    setData(result.data);
    setTotalCount(result.total);
  }, [currentPage, pageSize, sorting, fetchApi]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refresh = () => {
    // loadData(); // ✅ directly call it
  };

  const table = useAdvanceTable({
    data,
    columns,
    pageSize,
    pageCount: Math.ceil(totalCount / pageSize),
    pagination: true,
    sortable: enableSorting,
    selection: enableSelection,
    manualPagination,
    manualSorting: true,
    onSortingChange: setSorting,
    state: {
      pagination: {
        pageIndex: currentPage - 1,
        pageSize: pageSize,
      },
      sorting,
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
    refresh,
  };
};

export default usePaginatedTable;
