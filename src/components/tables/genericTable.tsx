import { ColumnDef } from '@tanstack/react-table';
import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import Avatar from 'components/base/Avatar';
import { Link } from 'react-router-dom';
import { UilAngleDown, UilAngleRight } from '@iconscout/react-unicons';
import InventoryExpandedRow from 'pages/user/inventory/inventoryExpandedRow';

export type ActionButton<T> = {
    label: string;
    onClick: (row: T) => void;
    className?: string;
    icon: any
};

export const GenericTablecolumns = (
    headers: any,
    actions?: ActionButton<any>[]
): ColumnDef<any>[] => {
    const dynamicColumns = Object.keys(headers).map((key) => {
          if (key === 'expander') {
            return {
              id: 'expander',
              header: () => null,
              cell: ({ row }) =>
                row.getCanExpand() ? (
                  <button
                    className="btn btn-sm btn-light d-flex align-items-center justify-content-center border shadow-sm p-0"
                    {...{ onClick: row.getToggleExpandedHandler() }}
                  >
                    {row.getIsExpanded() ? <UilAngleDown size="16" /> : <UilAngleRight size="16" />}
                  </button>
                ) : null,
              meta: {
                headerProps: { style: { width: '40px' } },
                cellProps: { className: 'text-center' },
              },
            }
        } else if (key === 'email') {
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
        } else if (key === 'status' || key === "data.status") {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.status || info.row.original.data.status;

                    const statusMap: Record<'active' | 'inactive' | 'pending' | 'banned' | 'approved' | 'rejected' | 'assigned' | 'available' | 'damage' | 'return pending' | 'report damage review' | 'paid' | 'unpaid' | 'partiallypaid' | 'draft', string> = {
                        active: 'success',
                        inactive: 'secondary',
                        pending: 'warning',
                        banned: 'danger',
                        approved: 'primary',
                        rejected: 'danger',
                        assigned: 'info',
                        available: 'success',
                        damage: 'danger',
                        'return pending': 'warning',
                        'report damage review': 'warning',
                        paid: 'success',
                        unpaid: 'danger',
                        "partiallypaid": 'warning',
                        draft: "secondary"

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
        } else if (headers[key] === 'Member') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const { data } = info.row.original;
                    return (
                        <Link to="#!" className=" d-flex align-items-center text-body">
                            <Avatar src={data?.imageUrl} size="m" />
                            <p className="mb-0 ms-3 text-body-emphasis fw-semibold">{data?.firstName}</p>
                        </Link>
                    );
                },
                meta: {
                    headerProps: {
                        style: { width: '15%', minWidth: '200px' },
                        className: 'px-1'
                    },
                    cellProps: { className: 'align-middle white-space-nowrap py-2' }
                }
            }

        } else if (key === 'data.paymentStatus') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.data.paymentStatus;

                    const statusMap: Record<'paid' | 'Overdue' | 'pending', string> = {
                        paid: 'success',
                        Overdue: 'danger',
                        pending: 'warning',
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
        } else if (key === 'data.birthday') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const birthday = info.row.original.data.birthday;
                    const age = calculateAge(birthday)
                    return (
                        <span className="text-body">
                            {age !== null ? `${age}Y` : '-'}
                        </span>
                    );
                },
                meta: {
                    headerProps: { style: { width: '5%', minWidth: '60px' } },
                    cellProps: { className: 'text-center' }
                }
            };
        } else if (key === 'paymentStatus') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.paymentStatus;

                    const statusMap: Record<'paid' | 'not_requested' | 'pending', string> = {
                        paid: 'success',
                        not_requested: 'secondary',
                        pending: 'warning',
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
        } else if (key === 'data.category') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.data.category[0];

                    const statusMap: Record<'news' | 'uncategorized' | 'pending', string> = {
                        news: 'info',
                        pending: 'secondary',
                        uncategorized: 'danger',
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
        } else if (key === 'data.isVerified') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const status = info.row.original.data.isVerified;
                    const statusMap: Record<'verified' | 'not_verified' , string> = {
                        verified: 'success',
                        not_verified: 'secondary',
                    };

                    const key = (status == true) ? "verified" : "not_verified";

                    return (
                        <span className={`badge bg-${statusMap[key]} text-capitalize`}>
                            {key || 'Unknown'}
                        </span>
                    );
                },
                meta: {
                    headerProps: { style: { width: '10%', minWidth: '120px' } },
                    cellProps: { className: 'text-center' }
                }
            };
        } else if (headers[key] === 'Sponsor') {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const { data } = info.row.original;
                    return (
                        <Link to="#!" className=" d-flex align-items-center text-body">
                            <Avatar src={data?.imageUrl} size="m" />
                            <p className="mb-0 ms-3 text-body-emphasis fw-semibold">{data?.name}</p>
                        </Link>
                    );
                },
                meta: {
                    headerProps: {
                        style: { width: '15%', minWidth: '200px' },
                        className: 'px-1'
                    },
                    cellProps: { className: 'align-middle white-space-nowrap py-2' }
                }
            }

        } else {
            return {
                accessorKey: key,
                header: headers[key],
                cell: (info: any) => {
                    const value =
                        key.includes('.') ? key.split('.').reduce((acc, curr) => acc?.[curr], info.row.original) : info.row.original[key];

                    if (key === 'createdAt') {
                        return <span className="text-body">{formatDate(value)}</span>;
                    }

                    return value;
                },
                meta: {
                    cellProps: { className: 'text-body' }
                }
            };
        }

    });
    if (actions && actions.length > 0) {
        const actionColumn: ColumnDef<any> = {
            id: 'actions',
            header: 'Actions',
            cell: ({ row: { original } }) => (
                <div className="d-flex gap-2 justify-content-center">
                    {actions.map(({ label, onClick, className, icon: Icon }, index) => {
                        if (label === 'Review Return Request' && original.status !== 'Return Pending' && original.status !== 'Report Damage Review') return;
                        const isPaymentAction = label === 'Payment';
                        const isStatusAction = label !== 'Payment';
                        const isDisabled =
                            (isPaymentAction && ['pending', 'paid', 'failed'].includes(original.paymentStatus)) ||
                            (isStatusAction && ['approved', 'rejected'].includes(original.status));
                        return Icon ? (
                            <button
                                key={index}
                                className={`btn btn-sm ${className || 'btn-outline-primary'}`}
                                onClick={() => onClick(original)}
                                disabled={isDisabled}
                                type="button"
                            >
                                <Icon size="16" />
                            </button>
                        ) : (
                            <button
                                key={index}
                                className={`btn btn-sm ${className || 'btn-outline-primary'}`}
                                onClick={() => onClick(original)}
                                disabled={isDisabled}
                                type="button"
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
            ),
            meta: {
                headerProps: { style: { width: '160px' } },
                cellProps: { className: 'text-center' },
            },
        };

        return [...dynamicColumns, actionColumn];
    }

    function formatDate(isoDate: string): string {
        if (!isoDate) return '-';
        const date = new Date(isoDate);
        return new Intl.DateTimeFormat('en-GB').format(date);
    }
    return [...dynamicColumns];

    function calculateAge(birthday: string): number | null {
        if (!birthday) return null;
        const birth = new Date(birthday);
        const today = new Date();
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    }
};


const GenericTable = () => {
    return (
        <div>
            <AdvanceTable
              tableProps={{ className: 'phoenix-table fs-9' }}
              renderSubComponent={(row) => (
                <InventoryExpandedRow data={row.original.data} padding={"ps-8"} />
              )}
            />
            <AdvanceTableFooter pagination />
        </div>
    );
};

export default GenericTable;
