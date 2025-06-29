import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Button } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { UilApps, UilBox, UilEdit, UilEye, UilFilter, UilListUl, UilPlus, UilTrash } from '@iconscout/react-unicons'; // Added UilPlus for 'Add Inventory Item'
import { useNavigate } from 'react-router-dom';
import { useModal } from 'hooks/useModal';
import { GenericModal } from 'hooks/genericModal';
import toast from 'react-hot-toast';
import GenericLoader from 'components/base/GenericLoader';
import EmptyState from 'components/base/genericNoRecords';

export type InventoryItem = {
    _id: string;
    itemNumber: string;
    name: string;
    purchaseDate: string;
    assetType: string;
    assignTo: string;
    status: string;
};



const inventoryHeaders = {
    ['_id']: 'Item. #', 
    ['data.itemName']: 'Name',    
    ['data.purchaseDate']: 'Purchase Date',
    ['data.assetType']: 'Asset Type',
    ['data.assignedToTeam']: 'Assign to',
    ['data.status']: 'Status',
};

const InventoryList = () => {
    const perPage = 10;
    const navigate = useNavigate();
    const [loader, setLoader] = useState(true);

    const [assetTypeFilter, setAssetTypeFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(true);

    const { isOpen, open, close } = useModal();
    const [selectedRow, setSelectedRow] = useState<InventoryItem | null>(null); 
    const [hasNoRecord, setHasNoRecord] = useState(false);
    const [refreshPage, setRefreshPage] = useState(false); 

    const fetchInventory = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        let query = `/api/club/inventory?page=${page}&perPage=${perPage}`; 

        if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
        if (searchTerm) query += `&search=${searchTerm}`;
        if (assetTypeFilter) query += `&assetType=${assetTypeFilter}`; // New filter
        if (statusFilter) query += `&status=${statusFilter}`; // New filter

        const result = await apiCall(query, { method: 'GET' });
        setLoader(false);
        const total = Number(result.headers.get('X-Total-Count')) || 0;
        console.log(result?.data, "Inventory result");
        setHasNoRecord(result && result.data.length === 0);

        const updatedData = Array.isArray(result?.data)
            ? result.data.map((record: any) => ({
                ...record,
            }))
            : [];

        return { data: updatedData, total };
    }, [searchTerm, assetTypeFilter, statusFilter]); // Dependencies for useCallback



    const viewInventoryItem = (row: InventoryItem) => {
        console.warn(row, "Viewing Inventory Item");
        navigate('/apps/inventory/details', {
            state: { _id: row?._id, inventoryItem: row }, // Pass the entire item or just the ID
        });
    };

    const editInventoryItem = (row: InventoryItem) => {
        console.warn(row, "Editing Inventory Item");
        navigate('/apps/inventory/edit', { // Adjust path to your edit screen
            state: { _id: row._id, inventoryItem: row },
        });
    };

    const deleteInventoryItem = (row: InventoryItem) => {
        console.warn(row, "Deleted Inventory Item");
        setSelectedRow(row);
        open();
    };

    const handleDeleteConfirm = async () => {
        setLoader(true);
        const url = `/api/club/inventory/${selectedRow?._id}`; // Updated API endpoint
        const method = 'DELETE';

        try {
            await apiCall(url, { method });
            setLoader(false);
            setRefreshPage(!refreshPage);
            toast.success('Inventory item deleted successfully!');
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            close(); 
        }
    };

    const actions = [
        {
            label: 'View',
            icon: UilEye,
            onClick: (row: any) => viewInventoryItem(row),
            className: 'btn-outline-primary',
        },
        {
            label: 'Edit',
            icon: UilEdit,
            onClick: (row: any) => editInventoryItem(row),
            className: 'btn-outline-warning',
        },
        {
            label: 'Delete',
            icon: UilTrash,
            onClick: (_e: any, row: any) => deleteInventoryItem(_e, row),
            className: 'btn-outline-danger',
        },
    ];

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchInventory,
        columns: GenericTablecolumns(inventoryHeaders, actions),
        pageSize: perPage,
    });

    useEffect(() => {
        refresh();
    }, [assetTypeFilter, statusFilter, searchTerm, refresh, refreshPage]);

    const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value || '';
        setSearchTerm(value);
        table.setGlobalFilter(value);
    };

    const handleAddInventoryItemRedirect = () => {
        navigate('/apps/inventory/add'); 
    };

    if (loader) {
        return (
            <GenericLoader message="Fetching Inventory Items" />
        );
    }

    return (
        <div>
            <PageBreadcrumb items={[{ label: 'Inventory List', url: '/inventory' }]} />
            <div className="mb-9">
                <h2 className="mb-5">Inventory List</h2>
                <AdvanceTableProvider {...table}>
                    <div className="mb-4">
                        <Card className="p-3">
                            <Row className="g-3 align-items-center flex-wrap">
                                <Col style={{ minWidth: 200 }}>
                                    <SearchBox
                                        style={{ width: '90%' }}
                                        size="sm"
                                        placeholder="Search inventory"
                                        onChange={handleSearchInputChange}
                                    />
                                </Col>

                                {showFilters && (
                                    <>
                                        <Col style={{ minWidth: 180 }}>
                                            <Form.Select
                                                aria-label="Asset Type"
                                                value={assetTypeFilter}
                                                onChange={(e) => setAssetTypeFilter(e.target.value)}
                                            >
                                                <option value="">Asset Type</option>
                                                <option value="Practice Equipment">Practice Equipment</option>
                                                <option value="Office">Office</option>
                                                <option value="Ground Equipment">Ground Equipment</option>
                                                {/* Add more asset types as needed */}
                                            </Form.Select>
                                        </Col>

                                        <Col style={{ minWidth: 180 }}>
                                            <Form.Select
                                                aria-label="Status"
                                                value={statusFilter}
                                                onChange={(e) => setStatusFilter(e.target.value)}
                                            >
                                                <option value="">Status</option>
                                                <option value="Available">Available</option>
                                                <option value="Damage">Damage</option>
                                                <option value="Audit Pending">Audit Pending</option>
                                                <option value="Assigned">Assigned</option>
                                                {/* Add more statuses as needed */}
                                            </Form.Select>
                                        </Col>
                                    </>
                                )}

                                <Col style={{ minWidth: 180 }}>
                                    <Button
                                        variant="outline-primary"
                                        className="w-100 d-flex align-items-center justify-content-center"
                                        onClick={() => setShowFilters(!showFilters)}
                                    >
                                        <UilFilter size="16" className="me-1" />
                                        {showFilters ? 'Hide Filters' : 'Show Filters'}
                                    </Button>
                                </Col>

                                <Col style={{ minWidth: 180 }}>
                                    <Button
                                        variant="primary"
                                        className="w-100 d-flex align-items-center justify-content-center"
                                        onClick={handleAddInventoryItemRedirect}
                                    >
                                        <UilPlus size="18" className="me-1" /> {/* Plus icon for adding */}
                                        Add Inventory Item
                                    </Button>
                                </Col>

                                <Col xs="auto" className="d-flex gap-2">
                                    <Button variant="light" className="p-2 d-flex align-items-center">
                                        <UilApps size="18" />
                                    </Button>
                                    <Button variant="light" className="p-2 d-flex align-items-center">
                                        <UilListUl size="18" />
                                    </Button>
                                </Col>
                            </Row>
                        </Card>
                    </div>

                    <div className="mx-n4 px-4 mx-lg-n6 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1">
                        {hasNoRecord ? (
                            <EmptyState
                                icon={<UilBox size={48} />}
                                message="No inventory items to display"
                            />
                        ) : (
                            <GenericTable />
                        )}
                    </div>
                </AdvanceTableProvider>

                <GenericModal
                    show={isOpen}
                    onClose={close}
                    title="Inventory Item Deletion"
                    backdrop="static"
                    keyboard={false}
                    confirmText="Yes, Delete"
                    onConfirm={handleDeleteConfirm} 
                >
                    <h4>
                        {`Are you sure you want to delete "${selectedRow?.data?.itemName}" (Item #${selectedRow?._id}) from your inventory list?`}
                    </h4>
                </GenericModal>
            </div>
        </div>
    );
};

export default InventoryList;