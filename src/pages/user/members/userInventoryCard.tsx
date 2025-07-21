import { apiCall } from 'helpers/api';
import React, { useState, useEffect } from 'react';
import { Modal, Card, Row, Col } from 'react-bootstrap';
import { Button, Container, Image } from 'react-bootstrap';
import AssignedItemDetail from './AssignedInventoryDetail';
import ReturnConfirmationModal from './ReturnConfirmationModal';
import DamageReportModal from './DamageReportModal';
// import { toast } from 'react-toastify';
// import ReturnConfirmationModal from './ReturnConfirmationModal'; // Assuming you moved modal to its own file

export type InventoryItemDisplay = {
    _id: string;
    itemName: string;
    imageUrl: string;
    serialNumber: string;
    isSelected: boolean;
    assignedDate?: string;
    itemId?: string;
    itemCondition?: string;
    location?: string;
};

const UserInventoryCard: React.FC<{ userProfile: any }> = ({ userProfile }) => {
    const [inventoryItems, setInventoryItems] = useState<InventoryItemDisplay[]>([]);
    const [selectedItem, setSelectedItem] = useState<InventoryItemDisplay | null>(null);
    const [showDetail, setShowDetail] = useState(true);
    const [showReturn, setShowReturn] = useState(false);
    const [showReport, setShowReport] = useState(false);
    const [reload, DoReload] = useState(false);
    // Fetch inventory from API
    const fetchInventoryItems = async () => {
        try {
            const response = await apiCall(`/api/club/inventory?reference=assignedById&outer_FILTERS=assignedTo:${userProfile._id}`, {
                method: 'GET'
            });

            // Adjust mapping to match your expected structure
            const items: InventoryItemDisplay[] = response?.data
            setInventoryItems(items);
        } catch (error) {
            // toast.error('Failed to fetch inventory.');
            console.error('Error fetching inventory:', error);
            setInventoryItems([]);
        }
    };

    useEffect(() => {
        if (userProfile?._id) {
            fetchInventoryItems();
        }
    }, [userProfile,reload]);

    const handleCardClick = (item: InventoryItemDisplay) => {
        console.log("clicked")
        setSelectedItem(item);
        setShowDetail(true)
    };



    const closeAll = () => {
        setShowDetail(false);
        setShowReturn(false);
        setShowReport(false);
        setSelectedItem(null)
    };

    const handleReturnConfirmation = async (formData: any) => {
        try {


            const finalFormData = new FormData();

            for (const key in formData) {
                if (key !== 'file' && formData[key] !== null) {
                    if (typeof formData[key] === 'object' && !(formData[key] instanceof File) && !(formData[key] instanceof Blob)) {
                        // If it's a plain object (your JSON data), stringify it
                        finalFormData.append(key, JSON.stringify(formData[key]));
                    } else {
                        // Otherwise, append as-is (for strings, numbers, etc.)
                        finalFormData.append(key, formData[key]);
                    }
                }
            }

            if (formData.file) {
                finalFormData.append('image', formData.file);
            }

            finalFormData.append('inventoryId', selectedItem?._id);

            const result = await apiCall(`/api/club/inventory/return-req`, {
                method: 'POST',
                body: finalFormData,
            });

            console.log('Return confirmed successfully:', result);
            closeAll()
            DoReload((reload)=>!reload)
        } catch (error) {
            console.error('Error confirming return:', error);
            alert('Failed to confirm return: ' + (error.message || 'Unknown error'));
        }
    };
    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-white rounded-lg shadow-md max-w-4xl mx-auto my-8 font-sans">
            <div className="d-flex flex-row justify-content-between items-center mb-3 border-b pb-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Inventory</h2>
                <div className="flex">
                    <a href="#" className="text-purple-600 hover:text-purple-800 font-medium mx-2">Returned Items</a>
                    <a href="#" className="text-purple-600 hover:text-purple-800 font-medium mx-2">Damage Report</a>
                </div>
            </div>

            <Row className="g-4">
                {inventoryItems.map(item => (
                    <Col xs={12} sm={6} lg={6} key={item._id}>
                        <Card
                            className="relative p-3 rounded-lg shadow-sm flex items-center space-x-4 border border-gray-200 hover:shadow-md transition-shadow duration-200 h-100"
                            onClick={() => handleCardClick(item)}
                        >
                            <Row>
                                <Col md={3}>
                                    <Card.Img
                                        src={item?.data?.imageUrl}
                                        alt={item?.data?.itemName}
                                        width={80}
                                        height={80}
                                        className="object-cover rounded-md"
                                    // onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                                    //     e.currentTarget.src = 'https://placehold.co/100x100/cccccc/333333?text=No+Image';
                                    // }}
                                    />
                                </Col>
                                <Col md={9}>
                                    <Card.Body className="p-0 ms-2 d-flex flex-column justify-content-center">
                                        <Card.Title className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">{item?.data?.itemName}</Card.Title>
                                        <div className="text-sm text-gray-600 space-y-1">
                                            <p className="flex items-center mb-0">
                                                <span className="text-yellow-500 ">&#9888;</span>
                                                <span className="text-primary mx-2">Report Damage</span>
                                            </p>
                                            <p className="flex items-center mb-0">
                                                <span className="text-blue-500 mr-0">&#8634;</span>
                                                <span className="text-primary mx-3">Return Item</span>
                                            </p>
                                        </div>
                                    </Card.Body>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                ))}
            </Row>

            <AssignedItemDetail
                isOpen={showDetail}
                item={selectedItem}
                onClose={closeAll}
                onReturn={() => { setShowDetail(false); setShowReturn(true); }}
                onReport={() => { setShowDetail(false); setShowReport(true); }}
            />

            <ReturnConfirmationModal
                isOpen={showReturn}
                item={selectedItem}
                onClose={closeAll}
                onConfirm={handleReturnConfirmation}
            />

            <DamageReportModal
                isOpen={showReport}
                item={selectedItem}
                onClose={closeAll}
                onSubmit={handleReturnConfirmation}
            />

        </div>
    );
};

export default UserInventoryCard;
