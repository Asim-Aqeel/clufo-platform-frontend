import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Button } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { UilApps, UilBox, UilEdit, UilEye, UilFileSearchAlt, UilFilter, UilListUl, UilPlus, UilTrash } from '@iconscout/react-unicons';
import { useNavigate } from 'react-router-dom';
import { useModal } from 'hooks/useModal';
import { GenericModal } from 'hooks/genericModal';
import toast from 'react-hot-toast';
import GenericLoader from 'components/base/GenericLoader';
import EmptyState from 'components/base/genericNoRecords';
import AssignInventoryModal from './AssignInventoryModal';
import ReturnRequestReviewModal from './ReturnRquestReviewModal';

const inventoryHeaders = {
    ['expander']: '',
    ['data.serialNumber']: 'Item. #',
    ['data.itemName']: 'Name',
    ['data.purchaseDate']: 'Purchase Date',
    ['data.assetType']: 'Asset Type',
    ['assignedTo.data.email']: 'Assign to',
    ['status']: 'Status',
};

const InventoryList = () => {
    const perPage = 10;
    const navigate = useNavigate();
    const [loader, setLoader] = useState(true);

    const [assetTypeFilter, setAssetTypeFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(true);
    const [statuses, setStatuses] = useState([]);
    const [assetTypes, setAssetTypes] = useState([]);
    const { isOpen, open, close } = useModal(); // For delete confirmation
    const { isOpen: isAssignModalOpen, open: openAssignModal, close: closeAssignModal } = useModal(); // For assign modal
    const { isOpen: isReturnReviewModalOpen, open: openReturnReviewModal, close: closeReturnReviewModal } = useModal(); // For return request review modal

    const [selectedRow, setSelectedRow] = useState<InventoryItem | null>(null);
    const [hasNoRecord, setHasNoRecord] = useState(false);
    const [refreshPage, setRefreshPage] = useState(false);
    const [selectedInventoryItems, setSelectedInventoryItems] = useState<InventoryItem[]>([]); // Changed to store InventoryItem objects
    const [selectedReturnRequest, setSelectedReturnRequest] = useState<ReturnRequest | null>(null); // State for the return request to review

    const fetchInventory = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        let query = `/api/club/inventory?page=${page}&perPage=${perPage}&reference=assignedById,assignedTo,lastLogId`;
        // let query = `/api/club/inventory?page=${page}&perPage=${perPage}`;

        if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
        if (searchTerm) query += `&search=${searchTerm}`;
        if (assetTypeFilter) query += `&filters=assetType:${assetTypeFilter}`;
        if (statusFilter) query += `&outer_FILTERS=status:${statusFilter}`;

        const result = await apiCall(query, { method: 'GET' });
        setLoader(false);
        const total = Number(result.headers.get('X-Total-Count')) || 0;
        console.log(result?.data, "Inventory result");
        setHasNoRecord(result && result.data.length === 0);

        const updatedData = Array.isArray(result?.data)
            ? result.data.map((record: any) => ({
                ...record,
                // Ensure the 'data' property exists and has 'itemName' for the GenericModal title
                data: {
                    ...record.data,
                    itemName: record.name || record.data?.itemName, // Use 'name' or existing 'itemName'
                }
            }))
            : [];

        return { data: updatedData, total };
    }, [searchTerm, assetTypeFilter, statusFilter]);

    const viewInventoryItem = (row: InventoryItem) => {
        console.warn(row, "Viewing Inventory Item");
        navigate('/apps/inventory/details', {
            state: { _id: row?._id, inventoryItem: row },
        });
    };

    const editInventoryItem = (row: InventoryItem) => {
        console.warn(row, "Editing Inventory Item");
        navigate('/apps/inventory/edit', {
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
        const url = `/api/club/inventory/${selectedRow?._id}`;
        const method = 'DELETE';

        try {
            await apiCall(url, { method });
            setLoader(false);
            setRefreshPage(!refreshPage);
            toast.success('Inventory item deleted successfully!');
            setSelectedInventoryItems([]); // Clear selection after deletion
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            close();
        }
    };

    const handleRowSelect = (row: InventoryItem, isSelected: boolean) => {
        setSelectedInventoryItems(prevSelected =>
            isSelected ? [...prevSelected, row] : prevSelected.filter(item => item._id !== row._id)
        );
    };

    const handleAssignSelection = () => {
        if (selectedInventoryItems.length === 0) {
            toast.error('Please select at least one item to assign.');
            return;
        }
        openAssignModal(); // This now opens the new AssignInventoryModal
    };

    const handleAssignmentSuccess = () => {
        // This callback will be called from the modal on successful assignment
        setRefreshPage(prev => !prev); // Trigger a refresh of the main table
        setSelectedInventoryItems([]); // Clear selected items after assignment
        console.log("reload called")
    };

    const handleReviewReturnRequest = (row: InventoryItem) => {
        setSelectedReturnRequest(row);
        openReturnReviewModal();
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
            label: 'Review Return Request', // New action
            icon: UilFileSearchAlt, // Icon for review
            onClick: (row: any) => handleReviewReturnRequest(row),
            className: 'btn-outline-info',
            // In a real application, you might conditionally render this based on item status
            // For example: show: row.data.status === 'Pending Return'
        },
        {
            label: 'Delete',
            icon: UilTrash,
            onClick: (row: any) => deleteInventoryItem(row), // Corrected to pass row directly
            className: 'btn-outline-danger',
        },
    ];

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchInventory,
        columns: GenericTablecolumns(inventoryHeaders, actions),
        pageSize: perPage,
        onRowSelect: handleRowSelect,
        selectedRows: selectedInventoryItems,
        enableSelection: true,
    });

    useEffect(() => {
        setStatuses([{ id: "Available", name: "Available" }, { id: "Assigned", name: "Assigned" }, { id: "Damage", name: "Damage" }]);
        setAssetTypes([{ id: "Practice Equipment", name: "Practice Equipment" }, { id: "office", name: "Office" }, { id: "ground Equipment", name: "Ground Equipment" }]);
        loadDummy()   //dummy call to resolve error from backend 
        refresh();

        console.log("reload do")
    }, [assetTypeFilter, statusFilter, searchTerm, refreshPage]);

    const loadDummy = async () => {
        try {
            await apiCall(`/api/club/member?page=1&perPage=1`, { method: 'GET' });
            await apiCall(`/api/club/inventory/history?page=1&perPage=1`, { method: 'GET' });
        } catch (err) {
            console.error(err)
        }
    }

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
                                                <option value="">Select Asset Type</option> {/* Changed placeholder */}
                                                {assetTypes.map((type) => (
                                                    <option key={type.id} value={type.id}>{type.name}</option>
                                                ))}
                                                {/* Add more asset types as needed */}
                                            </Form.Select>
                                        </Col>

                                        <Col style={{ minWidth: 180 }}>
                                            <Form.Select
                                                aria-label="Status"
                                                value={statusFilter}
                                                onChange={(e) => setStatusFilter(e.target.value)}
                                            >
                                                <option value="">Status</option> {/* Changed placeholder */}
                                                {statuses.map((s) => (
                                                    <option key={s.id} value={s.id}>{s.name}</option>
                                                ))}
                                                {/* Add more statuses as needed */}
                                            </Form.Select>
                                        </Col>
                                    </>
                                )}

                                <Col style={{ minWidth: 180 }}>
                                    <Button
                                        variant="outline-primary"
                                        className="w-100 d-flex align-items-center justify-content-center"
                                        onClick={handleAssignSelection}
                                        disabled={selectedInventoryItems.length === 0}
                                    >
                                        Assign Selection ({selectedInventoryItems.length})
                                    </Button>
                                </Col>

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
                                        <UilPlus size="18" className="me-1" />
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

                {/* Delete Confirmation Modal */}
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

                {/* Assign Inventory Modal */}
                <AssignInventoryModal
                    show={isAssignModalOpen}
                    onClose={closeAssignModal}
                    selectedItems={selectedInventoryItems}
                    onAssignmentSuccess={handleAssignmentSuccess} // Pass the callback
                />

                {/* Return Request Review Modal */}
                <ReturnRequestReviewModal
                    show={isReturnReviewModalOpen}
                    onClose={closeReturnReviewModal}
                    returnRequest={selectedReturnRequest}
                    onAcceptSuccess={() => {
                        setRefreshPage(prev => !prev); // Refresh the inventory list
                        setSelectedReturnRequest(null); // Clear the selected request
                    }}
                />
            </div>
        </div>
    );
};

export default InventoryList;
