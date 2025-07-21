import Button from "components/base/Button";
import { useState, useEffect, useCallback } from "react";
import { Form, Row, Col, Badge, ListGroup } from "react-bootstrap";
import { UilSearch } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faThLarge
} from '@fortawesome/free-solid-svg-icons';
import InventoryListToolBar from "./InvenotryListToolBar";
import { useLocation, useNavigate } from "react-router-dom";
import { apiCall } from "helpers/api";
import usePaginatedTable from "hooks/usePaginatedTable";
import { GenericTablecolumns } from "components/tables/genericTable";
import AdvanceTableProvider from "providers/AdvanceTableProvider";
import AdvanceTableFooter from "components/base/AdvanceTableFooter";
import InventoryExpandedRow from "./inventoryExpandedRow";

const STATIC_ASSIGNMENT_HISTORY = [
    { date: "June 12", description: "Assign to U19 women A", condition: "Good", assignedBy: "Admin" },
    { date: "June 08", description: "Item Returned from Mens Team", condition: "Good", returnedBy: "Carl P" },
    { date: "June 08", description: "Item Mark as Need Repair", condition: "Good", markedBy: "Admin" },
    { date: "June 06", description: "Item Condition Change to Good", condition: "Good", changedBy: "Admin" },
];

const STATIC_SERVICE_RECORDS = [
    { type: "Air valve fixing", date: "12/17/2023", cost: "£10.50" },
    { type: "Treading Fixing", date: "12/17/2023", cost: "£79.20" },
    { type: "Manufacture Date", date: "12/17/2023", value: "£99.20" },
];

const InventoryDetails = () => {
    const location = useLocation()
    const navigate = useNavigate();

    const { inventoryItem } = location.state || {};
    const [item, setItem] = useState(inventoryItem);
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedIndex, setExpandedIndex] = useState(null); // <-- Add this

    const toggleExpand = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };
    const fetchInventoryHistory = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        // let query = `/api/club/inventory/history?page=${page}&perPage=${perPage}&reference=assignedById,assignedTo,lastLogId`;
        let query = `/api/club/inventory/history?page=${page}&perPage=${perPage}&outer_sort=-createdAt&reference=from,approvedBy&outer_FILTERS=inventoryId:${item._id}`;

        if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
        // if (searchTerm) query += `&search=${searchTerm}`;
        // if (assetTypeFilter) query += `&assetType=${assetTypeFilter}`;
        // if (statusFilter) query += `&status=${statusFilter}`;

        const result = await apiCall(query, { method: 'GET' });
        setIsLoading(false);
        const total = Number(result.headers.get('X-Total-Count')) || 0;
        console.log(total, result?.data, "Inventory result");
        // setHasNoRecord(result && result.data.length === 0);

        // const updatedData = Array.isArray(result?.data)
        //     ? result.data.map((record: any) => ({
        //         ...record,
        //         // Ensure the 'data' property exists and has 'itemName' for the GenericModal title
        //         data: {
        //             ...record.data,
        //             itemName: record.name || record.data?.itemName, // Use 'name' or existing 'itemName'
        //         }
        //     }))
        //     : [];

        return { data: result?.data, total };
    }, [item]);

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchInventoryHistory,
        columns: [],
        pageSize: 10,
    });
    useEffect(() => {
        // refresh();

        console.log("reload do")
    }, [refresh]);


    useEffect(() => {
        if (!item) {
            console.warn("No inventory item data provided in route state.");
            // Optionally, navigate back to the list or show an error
            // navigate('/apps/inventory/list'); 
        }
    }, [item, navigate]); // Added navigate to dependency array

    // Derived data for easier access in JSX
    const displayedItem = item?.data;

    const formatActivityDate = (isoString) => {
        const date = new Date(isoString);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    if (!displayedItem) {
        return (
            <div className="mb-9">
                <h2 className="mb-4">Item Details</h2>
                {/* <InventoryListToolBar /> */}
                <div className="bg-white p-5 rounded-3 text-center">
                    <p>No item data found. Please select an item from the inventory list.</p>
                    <Button onClick={() => navigate('/apps/inventory/list')}>Go to Inventory List</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="mb-9">
            <h2 className="mb-4">Item Details</h2>
            {/* <InventoryListToolBar /> */}

            {/* Main Item Details Card */}
            <div className="bg-white p-5 rounded-3 mb-5">
                <h4 className="mb-4">{displayedItem.itemName}</h4>
                <Row className="g-4">
                    <Col xs={12} sm={4} md={3} lg={2} className="d-flex justify-content-center align-items-center">
                        <div className="border rounded-3 overflow-hidden" style={{ width: '150px', height: '150px' }}>
                            <img src={displayedItem.imageUrl} alt={displayedItem.itemName} className="img-fluid w-100 h-100 object-fit-cover" />
                        </div>
                    </Col>
                    <Col xs={12} sm={8} md={9} lg={10}>
                        <Row className="g-3">
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Status</p>
                                <Badge bg="primary">{displayedItem.status}</Badge>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Assigned To:</p>
                                <div className="d-flex align-items-center">
                                    {item?.assignedTo?.data?.imageUrl && (
                                        <img
                                            src={item?.assignedTo?.data?.imageUrl}
                                            alt={item?.assignedTo?.data?.firstName}
                                            width="24"
                                            height="24"
                                            className="rounded-circle me-2 object-fit-cover"
                                        />
                                    )}
                                    <span className="text-900">{item?.assignedTo?.data?.firstName || 'N/A'}</span>
                                </div>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Condition</p>
                                <p className="text-900 mb-0">{displayedItem.condition}</p>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Mark As</p>
                                <p className="text-900 mb-0">{displayedItem.markAs}</p>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Sponsored By</p>
                                <div className="d-flex align-items-center">
                                    {/* {sponsoredByOrg?.logo && (
                                        <img
                                            src={sponsoredByOrg.logo}
                                            alt={sponsoredByOrg.name}
                                            width="24"
                                            height="24"
                                            className="me-2 object-fit-contain"
                                        />
                                    )} */}
                                    <span className="text-900">{displayedItem?.sponsoredBy || 'N/A'}</span>
                                </div>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Asset Type</p>
                                <p className="text-900 mb-0">{displayedItem.assetType}</p>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Value</p>
                                <p className="text-900 mb-0">£{displayedItem.itemValue}</p>
                            </Col>
                            <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Remarks</p>
                                <p className="text-900 mb-0">{displayedItem.remarks}</p>
                            </Col>
                            {/* Removed Serial # as it's not in the provided data structure */}
                            {/* <Col xs={6} md={3}>
                                <p className="text-800 fw-semi-bold mb-1">Serial #</p>
                                <p className="text-900 mb-0">{item.details.serial}</p>
                            </Col> */}
                        </Row>
                    </Col>
                </Row>
            </div>

            <Row className="g-5">

                {/* {displayedItem.playerJerseyKits.generated.length > 0 && (
                    <Col lg={12}>
                        <div className="bg-white p-5 rounded-3 h-100">
                            <div className="mt-4">
                                <h5 className="mb-3 ">Line Items</h5>
                                <ListGroup>
                                    {displayedItem.playerJerseyKits.generated.map((kit, i) => (
                                        <ListGroup.Item key={i} className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <strong className="me-2">Kit #{kit.kitNumber}</strong>
                                                {kit.includes.length > 0 && (
                                                    <small className="text-muted">
                                                        Includes: {kit.includes.join(', ')}
                                                    </small>
                                                )}
                                            </div>
                                            <span className="badge bg-secondary rounded-pill">
                                                {kit.includes.length} items
                                            </span>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </div>
                        </div>
                    </Col>
                )}
                {displayedItem.goalkeeperKits?.length && displayedItem.goalkeeperKits?.[0]?.kitNumber && (
                    <Col lg={12}>
                        <div className="bg-white p-5 rounded-3 h-100">
                            <div className="mt-4">
                                <h5 className="mb-3 ">Line Items</h5>
                                <ListGroup>
                                    {displayedItem.goalkeeperKits.map((kit, i) => (
                                        <ListGroup.Item key={kit.id || i} className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <strong className="me-2">Kit #{kit.kitNumber}</strong>
                                                <div className="text-muted small">
                                                    {kit.jerseyColor} <br />
                                                    {kit.shortColour} <br />
                                                    {kit.socksColour}
                                                </div>
                                            </div>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            </div>
                        </div>
                    </Col>
                )} */}
                <InventoryExpandedRow data={displayedItem} />
                {/* Assignment History & Log Card */}
                <Col lg={6}>
                    <div className="bg-white p-5 rounded-3 h-100">
                        <AdvanceTableProvider {...table}>


                            <h5 className="mb-4">Assignment History & Log</h5>
                            {table
                                .getRowModel()
                                .rows.map(row => row.original)
                                .map((entry, index) => {
                                    let descriptionContent = null;
                                    let conditionText = "";
                                    let performedByContent = null;
                                    let performedByName = entry.approvedBy?.email; // Default to approvedBy email
                                    let displayDate = "";

                                    // Determine description, condition, and who performed the action based on type
                                    switch (entry.type) {
                                        case "Create":
                                            descriptionContent = <span>Item Created</span>;
                                            conditionText = entry.data?.condition || "";
                                            performedByContent = <span>by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.createdAt);
                                            break;

                                        case "Assignment":
                                            const assignedToDisplayName =
                                                (entry.from?.data?.firstName && entry.from?.data?.lastName
                                                    ? `${entry.from.data.firstName} ${entry.from.data.lastName}`
                                                    : (entry.from?.userId || 'a user'));

                                            descriptionContent = <span>Assign to <a href="#!">{assignedToDisplayName}</a></span>;
                                            conditionText = entry.data?.condition || "Good"; // Use data condition, fallback to "Good" as per image
                                            performedByContent = <span>Assign by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.createdAt);
                                            break;

                                        case "Return":
                                            const returnedFromDisplayName =
                                                (entry.from?.data?.firstName && entry.from?.data?.lastName
                                                    ? `${entry.from.data.firstName} ${entry.from.data.lastName}`
                                                    : (entry.from?.userId || 'a user'));

                                            descriptionContent = <span>Item Returned from <a href="#!">{returnedFromDisplayName}</a></span>;
                                            // Check if `isItemConditionConfirmed` exists and is 'true', otherwise use data.condition or default to 'Good'
                                            // conditionText = (entry.data?.confirmationCheck === "true" || entry.data?.isItemConditionConfirmed === "true")
                                            //     ? "Good"
                                            //     : (entry.data?.condition || "Unspecified");
                                            conditionText = entry.data?.condition || "Good";
                                            performedByContent = <span>Return by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.updatedAt || entry.createdAt);
                                            break;

                                        case "Damage": // This maps to "Item Mark as Need Repair" in your image
                                            const returnedDamagedFromDisplayName =
                                                (entry.from?.data?.firstName && entry.from?.data?.lastName
                                                    ? `${entry.from.data.firstName} ${entry.from.data.lastName}`
                                                    : (entry.from?.userId || 'a user'));
                                            descriptionContent = <span>Item Reported Damaged from <a href="#!">{returnedDamagedFromDisplayName}</a></span>;
                                            conditionText = entry.data?.condition || "Good"; // Assuming condition is based on data, otherwise "Good"
                                            performedByContent = <span>Marked by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.createdAt);
                                            break;

                                        // case "Update": // This maps to "Item Condition Change to Good" in your image
                                        //     // Assuming "Update" type with specific data means a condition change
                                        //     descriptionContent = <span>Item Updated</span>;
                                        //     conditionText = entry.data?.condition || "N/A";
                                        //     performedByContent = <span>Updated by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                        //     displayDate = formatActivityDate(entry.createdAt);
                                        //     break;
                                        case "Update":
                                            const changes = entry.data?.changes || [];
                                            descriptionContent = (
                                                <div>
                                                    {changes.length === 1 ? (
                                                        <p className="mb-0">{changes[0]}</p>
                                                    ) : (
                                                        <div>
                                                            <p className="mb-0">{changes.length} changes made</p>
                                                            <button
                                                                className="btn btn-link p-0 text-primary text-sm"
                                                                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                                            >
                                                                {expandedIndex === index ? "Hide Details" : "Show Details"}
                                                            </button>
                                                            {expandedIndex === index && (
                                                                <ul className="mt-2 ms-3 text-muted" style={{ fontSize: "0.9rem" }}>
                                                                    {changes.map((c, i) => <li key={i}>{c}</li>)}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                            conditionText = entry.data?.condition || "Good"; // Assuming condition is based on data, otherwise "Good"
                                            performedByContent = <span>Updated by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.createdAt);
                                            break;

                                        default:
                                            descriptionContent = <span>Item {entry.type}</span>;
                                            performedByContent = <span>by <a href="#!">{performedByName || 'N/A'}</a></span>;
                                            displayDate = formatActivityDate(entry.createdAt);
                                    }

                                    return (
                                        <div key={index} className="mb-3">
                                            <p className="text-800 fw-semi-bold mb-1">{displayDate}</p>
                                            <div className="text-900" style={{
                                                display: 'grid',
                                                // These column widths are crucial for matching the image's alignment.
                                                // Adjust 'px' values as needed to fine-tune.
                                                gridTemplateColumns: 'minmax(180px, 1.5fr) minmax(120px, 0.8fr) minmax(130px, 1fr)',
                                                alignItems: 'center',
                                                gap: '20px'
                                            }}>
                                                {/* Column 1: Description */}
                                                <p className="mb-0">
                                                    {descriptionContent}
                                                </p>

                                                {/* Column 2: Condition (conditionally rendered) */}
                                                {conditionText && (
                                                    <p className="mb-0 text-nowrap">
                                                        Condition <span className="fw-semi-bold">{conditionText}</span>
                                                    </p>
                                                )}

                                                {/* Column 3: Performed By */}
                                                <p className="mb-0 text-nowrap">
                                                    {performedByContent}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            {/* {STATIC_ASSIGNMENT_HISTORY.map((entry, entry) => (
                            <div key={index} className="mb-3">
                            <p className="text-800 fw-semi-bold mb-1">{entry.date}</p>
                            <p className="text-900 mb-0">
                            {entry.description} &bull; Condition <span className="fw-semi-bold">{entry.condition}</span> by <a href="#!">{entry.assignedBy || entry.returnedBy || entry.markedBy || entry.changedBy}</a>
                            </p>
                            </div>
                            ))} */}
                            <AdvanceTableFooter pagination className="mt-2 pb-0" />

                        </AdvanceTableProvider>
                    </div>
                </Col>



                {/* Service Records and Cost Card */}
                <Col lg={6}>
                    <div className="bg-white p-5 rounded-3 h-100">
                        <h5 className="mb-4">Service Records and Cost</h5>
                        {STATIC_SERVICE_RECORDS.map((record, index) => (
                            <div key={index} className="mb-3 d-flex justify-content-between">
                                <div>
                                    <p className="text-900 mb-0 fw-semi-bold">{record.type}</p>
                                    <p className="text-800 fs-9 mb-0">{record.date}</p>
                                </div>
                                {record.cost && <p className="text-900 mb-0">{record.cost}</p>}
                                {record.value && <p className="text-900 mb-0">{record.value}</p>}
                            </div>
                        ))}
                    </div>
                </Col>
            </Row>
        </div >
    );
};

export default InventoryDetails;