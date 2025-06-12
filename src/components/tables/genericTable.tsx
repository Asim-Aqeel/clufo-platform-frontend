import { ColumnDef } from '@tanstack/react-table';
import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import { ClubList } from 'pages/admin/clubList';

export type ActionButton<T> = {
    label: string;
    onClick: (row: T) => void;
    className?: string;
};

export const GenericTablecolumns = (
    headers: any,
    actions?: ActionButton<ClubList>[]
): ColumnDef<ClubList>[] => {
    const dynamicColumns = Object.keys(headers).map((key) => {
        if (key === 'email') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const email = info.row.original.email;
                    return <a href={`mailto:${email}`}>{email}</a>;
                },
                meta: {
                    headerProps: { style: { width: '15%', minWidth: '200px' } },
                    cellProps: { className: 'white-space-nowrap' }
                }
            };
        } else if (key === 'status') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.status;

                    const statusMap: Record<'active' | 'inactive' | 'pending' | 'banned' | 'approved' | 'rejected', string> = {
                        active: 'success',
                        inactive: 'secondary',
                        pending: 'warning',
                        banned: 'danger',
                        approved: 'primary',
                        rejected: 'danger'
                    };

                    const key = status?.toLowerCase() as keyof typeof statusMap;
                    const badgeClass = statusMap[key] || 'info';

                    return (
                        <span className={`badge bg-${badgeClass} text-capitalize`}>
                            {status || 'Unknown'}
                        </span>
                    );
                },
                meta: {
                    headerProps: { style: { width: '10%', minWidth: '120px' } },
                    cellProps: { className: 'text-center' }
                }
            };
        } else {
            return {
                accessorKey: key,
                header: headers[key],
                meta: {
                    cellProps: { className: 'text-body' }
                }
            };
        }
    });

    if (actions && actions.length > 0) {
        const actionColumn: ColumnDef<ClubList> = {
            id: 'actions',
            header: 'Actions',
            cell: ({ row: { original } }) => (
                <div className="d-flex gap-2 justify-content-center">
                    {actions.map(({ label, onClick, className }, index) => (
                        <button
                            key={index}
                            className={`btn btn-sm ${className || 'btn-outline-primary'}`}
                            onClick={() => onClick(original)}
                            disabled={original.status === 'approved' || original.status === 'rejected'}
                            type="button"
                        >
                            {label}
                        </button>
                    ))}
                </div>
            ),
            meta: {
                headerProps: { style: { width: '160px' } },
                cellProps: { className: 'text-center' },
            },
        };

        return [...dynamicColumns, actionColumn];
    }
    return [...dynamicColumns];
};


const GenericTable = () => {
    return (
        <div>
            <AdvanceTable tableProps={{ className: 'phoenix-table fs-9' }} />
            <AdvanceTableFooter pagination />
        </div>
    );
};

export default GenericTable;
