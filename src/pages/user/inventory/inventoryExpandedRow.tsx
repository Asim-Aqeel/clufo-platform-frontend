import React from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router-dom';

import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import RevealDropdown, { RevealDropdownTrigger } from 'components/base/RevealDropdown';
import ActionDropdownItems from 'components/common/ActionDropdownItems';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';

type PlayerKit = {
    kitNumber: string;
    includes: string[];
    sizes: {
        shirt?: string;
        short?: string;
        sleeve?: string;
    };
    conditions: {
        shirt?: string;
        short?: string;
        sleeve?: string;
    };
};

type GoalkeeperKit = {
    kitNumber?: string;
    jerseyColor?: string;
    shortColour?: string;
    socksColour?: string;
    conditions?: string;
    sizes?: string;
};

const InventoryExpandedRow = ({ data, padding }: { data: any, padding: string }) => {
    const { playerJerseyKits, goalkeeperKits } = data;

    // ---- Player Kit Columns ----
    const playerColumns: ColumnDef<PlayerKit>[] = [
        { accessorKey: 'kitNumber', header: 'Kit #' },
        {
            accessorKey: 'includes',
            header: 'Includes',
            cell: ({ getValue }) => (getValue() as string[]).join(', ')
        },
        { accessorKey: 'sizes.shirt', header: 'Shirt Size' },
        { accessorKey: 'sizes.short', header: 'Short Size' },
        { accessorKey: 'sizes.sleeve', header: 'Sleeve Size' },
        { accessorKey: 'conditions.shirt', header: 'Shirt Condition' },
        { accessorKey: 'conditions.short', header: 'Short Condition' },
        { accessorKey: 'conditions.sleeve', header: 'Sleeve Condition' },
        {
            id: 'action',
            cell: () => (
                <RevealDropdownTrigger>
                    <RevealDropdown>
                        <ActionDropdownItems />
                    </RevealDropdown>
                </RevealDropdownTrigger>
            ),
            meta: {
                headerProps: { style: { width: '7%' } },
                cellProps: { className: 'text-end' }
            }
        }
    ];

    // ---- Goalkeeper Kit Columns ----
    const goalkeeperColumns: ColumnDef<GoalkeeperKit>[] = [
        { accessorKey: 'kitNumber', header: 'Kit #' },
        { accessorKey: 'jerseyColor', header: 'Jersey Color' },
        { accessorKey: 'shortColour', header: 'Short Color' },
        { accessorKey: 'socksColour', header: 'Socks Color' },
        { accessorKey: 'conditions', header: 'Condition' },
        { accessorKey: 'sizes', header: 'Size' },
        {
            id: 'action',
            cell: () => (
                <RevealDropdownTrigger>
                    <RevealDropdown>
                        <ActionDropdownItems />
                    </RevealDropdown>
                </RevealDropdownTrigger>
            ),
            meta: {
                headerProps: { style: { width: '7%' } },
                cellProps: { className: 'text-end' }
            }
        }
    ];

    const playerTable = useAdvanceTable({
        data: playerJerseyKits?.generated || [],
        columns: playerColumns,
        pageSize: 5,
        pagination: true,
        selection: true,
        sortable: true
    });

    const goalkeeperTable = useAdvanceTable({
        data: goalkeeperKits || [],
        columns: goalkeeperColumns,
        pageSize: 5,
        pagination: true,
        selection: true,
        sortable: true
    });

    return (
        <div className={"p-3 rounded  mt-1 " + padding}>
            {/* Player Jersey Kits Table */}
     {
    playerJerseyKits?.generated?.length > 0 && (
        <>
            <h5 className="fw-bold text-primary mb-3">Player Jersey Kits</h5>

            {/* Show Colors */}
            <div className="mb-3 d-flex flex-wrap gap-3">
                <div>
                    <span className="fw-bold text-dark me-2">Shirt Color:</span>
                    <span className="">{playerJerseyKits.shirtColor || 'N/A'}</span>
                </div>
                <div>
                    <span className="fw-bold text-dark me-2">Short Color:</span>
                    <span className="">{playerJerseyKits.shortColor || 'N/A'}</span>
                </div>
                <div>
                    <span className="fw-bold text-dark me-2">Sleeve Color:</span>
                    <span className="">{playerJerseyKits.sleeveColor || 'N/A'}</span>
                </div>
            </div>

            <AdvanceTableProvider {...playerTable}>
                <AdvanceTable
                    tableProps={{
                        size: 'sm',
                        className: 'phoenix-table fs-9 mb-0 border-top border-translucent'
                    }}
                    rowClassName="hover-actions-trigger btn-reveal-trigger position-static"
                />
                <AdvanceTableFooter pagination />
            </AdvanceTableProvider>
        </>
    )
}


            {/* Goalkeeper Kits Table */}
            {
                goalkeeperKits?.length > 0 && goalkeeperKits?.[0]?.kitNumber && (
                    <>
                        <h5 className="fw-bold text-primary mb-3 mt-4">Goalkeeper Kits</h5>
                        <AdvanceTableProvider {...goalkeeperTable}>
                            <AdvanceTable
                                tableProps={{
                                    size: 'sm',
                                    className: 'phoenix-table fs-9 mb-0 border-top border-translucent'
                                }}
                                rowClassName="hover-actions-trigger btn-reveal-trigger position-static"
                            />
                            <AdvanceTableFooter pagination />
                        </AdvanceTableProvider>
                    </>
                )
            }
        </div >
    );
};

export default InventoryExpandedRow;
