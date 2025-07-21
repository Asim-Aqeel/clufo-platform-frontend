import { useEffect, useState, useCallback } from 'react';
import useAdvanceTable from './useAdvanceTable';
import { SortingState, ExpandedState } from '@tanstack/react-table';

interface UsePaginatedTableProps<T> {
  fetchApi: (page: number, perPage: number, sortBy?: string, order?: 'asc' | 'desc') => Promise<{ data: T[]; total: number }>;
  columns: any[];
  pageSize?: number;
  manualPagination?: boolean;
  enableSorting?: boolean;
  enableSelection?: boolean;
  idKey?: string; 
  onRowSelect?: (row: T, isSelected: boolean) => void;
  selectedRows?: string[]; 
}

const usePaginatedTable = <T,>({
  fetchApi,
  columns,
  pageSize = 10,
  manualPagination = true,
  enableSorting = true,
  enableSelection = true,
  idKey = '_id', 
  onRowSelect,
  selectedRows = [], 
}: UsePaginatedTableProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expanded, setExpanded] = useState<ExpandedState>({}); // ✅ added

  const loadData = useCallback(async () => {
    let sortBy: string | undefined;
    let order: 'asc' | 'desc' | undefined;

    if (sorting.length > 0) {
      sortBy = sorting[0].id.split('_')[1];
      order = sorting[0].desc ? 'desc' : 'asc';
    }

    const result = await fetchApi(currentPage, pageSize, sortBy, order);
    setData(result.data);
    setTotalCount(result.total);
  }, [currentPage, pageSize, sorting, fetchApi]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refresh = () => {
    loadData();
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
    getRowId: (originalRow: T) => String(originalRow[idKey]),
    getRowCanExpand: () => true, // ✅ required for expandable rows
    state: {
      pagination: {
        pageIndex: currentPage - 1,
        pageSize: pageSize,
      },
      sorting,
      rowSelection: Object.fromEntries(
        selectedRows.map(id => [id[idKey], true])
      ),
      expanded, // ✅ add expanded state
    },
    onExpandedChange: setExpanded, // ✅ handle row expansion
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
    onRowSelectionChange: (updater: any) => {
      let newRowSelection: { [key: string]: boolean };
      const prevRowSelection = table.getState().rowSelection;

      if (typeof updater === 'function') {
        newRowSelection = updater(prevRowSelection);
      } else {
        newRowSelection = updater;
      }

      const newlySelectedIds = Object.keys(newRowSelection).filter(id => newRowSelection[id] && !prevRowSelection[id]);
      const newlyUnselectedIds = Object.keys(prevRowSelection).filter(id => prevRowSelection[id] && !newRowSelection[id]);

      newlySelectedIds.forEach(id => {
        const selectedObj = data.find(item => String(item[idKey]) === id);
        if (selectedObj) {
          onRowSelect?.(selectedObj, true); 
        }
      });

      newlyUnselectedIds.forEach(id => {
        const unselectedObj = data.find(item => String(item[idKey]) === id);
        if (unselectedObj) {
          onRowSelect?.(unselectedObj, false); 
        }
      });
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
