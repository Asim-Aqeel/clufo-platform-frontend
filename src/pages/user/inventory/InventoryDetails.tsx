import Button from "components/base/Button";
import { useState, useEffect } from "react";
import { Form, Row, Col, Badge } from "react-bootstrap";
import { UilSearch } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBars,
    faThLarge
} from '@fortawesome/free-solid-svg-icons';
import InventoryListToolBar from "./InvenotryListToolBar";
import { useLocation, useNavigate } from "react-router-dom";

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
    useEffect(() => {
        if (!item) {
            console.warn("No inventory item data provided in route state.");
            // Optionally, navigate back to the list or show an error
            // navigate('/apps/inventory/list'); 
        }
    }, [item, navigate]); // Added navigate to dependency array

    // Derived data for easier access in JSX
    const displayedItem = item?.data;

    // // Lookups for assignedTo and sponsoredBy using the IDs from displayedItem
    // const assignedUser = ALL_USERS.find(user => user.id === displayedItem?.assignedToUser);
    // const sponsoredByOrg = ALL_SPONSORS.find(sponsor => sponsor.id === displayedItem?.sponsoredBy);

    // Render a message if no item data is available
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
                                    {/* {assignedUser?.avatar && (
                                        <img
                                            src={assignedUser.avatar}
                                            alt={assignedUser.name}
                                            width="24"
                                            height="24"
                                            className="rounded-circle me-2 object-fit-cover"
                                        />
                                    )} */}
                                    <span className="text-900">{displayedItem?.assignedToTeam || 'N/A'}</span>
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
                {/* Assignment History & Log Card */}
                <Col lg={6}>
                    <div className="bg-white p-5 rounded-3 h-100">
                        <h5 className="mb-4">Assignment History & Log</h5>
                        {STATIC_ASSIGNMENT_HISTORY.map((entry, index) => (
                            <div key={index} className="mb-3">
                                <p className="text-800 fw-semi-bold mb-1">{entry.date}</p>
                                <p className="text-900 mb-0">
                                    {entry.description} &bull; Condition <span className="fw-semi-bold">{entry.condition}</span> by <a href="#!">{entry.assignedBy || entry.returnedBy || entry.markedBy || entry.changedBy}</a>
                                </p>
                            </div>
                        ))}
                        <a href="#!" className="text-primary text-decoration-underline mt-3 d-inline-block">View All</a>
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
        </div>
    );
};

export default InventoryDetails;