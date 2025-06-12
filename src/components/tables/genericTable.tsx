import { ColumnDef } from '@tanstack/react-table';
import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';

import { Member } from 'data/members';

export const GenericTablecolumns = (headers: any): ColumnDef<Member>[] => 
  Object.keys(headers).map((key) => ({
    accessorKey: key,
    header: headers[key],
    meta: {
    //   headerProps: { style: { width: '10%' } },
      cellProps: { className :"fw-bold text-body-emphasis" }
    }
  }));

const GenericTable = () => {
  return (
    <div>
      <AdvanceTable tableProps={{ className: 'phoenix-table fs-9' }} />
      <AdvanceTableFooter pagination />
    </div>
  );
};

export default GenericTable;
