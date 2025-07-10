import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Row, Col } from 'react-bootstrap';
import toast from 'react-hot-toast';
import { apiCall } from 'helpers/api'; // Assuming apiCall is available as in your sample
import { UilFileSearchAlt } from '@iconscout/react-unicons';

// Re-using existing types from AssignInventoryModal for consistency
// export type InventoryItem = {
//     _id: string;
//     createdAt: string;
//     updatedAt: string;
//     __v: number;
//     data: {
//         itemName: string;
//         quantity: string;
//         condition: string;
//         status: string; // e.g., 'Assigned', 'Available', 'Pending Return'
//         assetType: string;
//         group: string;
//         category: string;
//         loanOption: string;
//         sponsoredItem: string;
//         sponsorName: string;
//         sponsorObligation: string;
//         receiptConfirmationRequired: string;
//         signatureRequired: string;
//         itemValue: string;
//         serialNumber: string;
//         productNumber: string;
//         color: string;
//         purchaseDate: string;
//         remarks: string;
//         subItems: string;
//         goalkeeperKits: string;
//         imageUrl?: string;
//     };
// };

// export type User = {
//     _id: string;
//     userId: string;
//     data: {
//         firstName: string;
//         lastName: string;
//         email: string;
//         imageUrl?: string;
//         clubOffice?: string; // Added clubOffice based on image
//     };
//     name: string;
//     avatarUrl: string;
// };

// // New type for the Return Request
// export type ReturnRequest = {
//     _id: string;
//     itemId: string;
//     userId: string;
//     requestType: 'Return Request'; // Can be extended if other request types exist
//     requestDate: string; // Date in 'YYYY-MM-DD' format
//     userComment: string;
//     status: 'Pending' | 'Accepted' | 'Rejected'; // Status of the return request
//     // Potentially include full item and user details for easier display
//     itemDetails: InventoryItem;
//     userDetails: User;
// };

interface ReturnRequestReviewModalProps {
    show: boolean;
    onClose: () => void;
    returnRequest: any | null; // The specific return request to review
    onAcceptSuccess?: () => void;
}

const ReturnRequestReviewModal: React.FC<ReturnRequestReviewModalProps> = ({ show, onClose, returnRequest, onAcceptSuccess }) => {
    const [isAccepting, setIsAccepting] = useState(false);

    // Reset state when modal opens or returnRequest changes
    useEffect(() => {
        if (show) {
            setIsAccepting(false);
        }
    }, [show, returnRequest]);

    const handleAcceptReturn = async () => {
        if (!returnRequest) {
            toast.error('No return request selected for review.');
            return;
        }

        setIsAccepting(true);
        try {
            await apiCall(`/api/club/inventory/return-approve`, {
                method: 'POST',
                body: { inventoryId: returnRequest?._id }
                // No body needed if the ID is in the URL and action is implied
            });
            toast.success('Return request accepted successfully!');
            onClose();
            if (onAcceptSuccess) {
                onAcceptSuccess();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to accept return request.');
            console.error('Error accepting return request:', err);
        } finally {
            setIsAccepting(false);
        }
    };

    if (!returnRequest) {
        return null; // Don't render modal if no request is provided
    }
    console.log('returnRequest :>> ', returnRequest);
    returnRequest;

    return (
        <Modal show={show} onHide={onClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Inventory Review - Return Request</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="p-2">

                    <h5 className="mb-3">Item Details</h5>
                    {/* <Card className="mb-4 p-3 shadow-sm"> */}
                    <Row className="g-2 p-2"> {/* Added g-2 for gap */}
                        <Col md={6}>
                            <p className="mb-1"><strong>Item Name</strong><br />{returnRequest.data.itemName}</p>
                            <p className="mb-1"><strong>Asset Type</strong><br />{returnRequest.data.assetType}</p>
                            <p className="mb-0"><strong>Item Condition</strong><br />{returnRequest.data.condition}</p>
                        </Col>
                        <Col md={6}>
                            <p className="mb-1"><strong>Serial No</strong><br />{returnRequest.data.serialNumber || 'N/A'}</p>
                            <p className="mb-1">
                                <strong>Current Status</strong><br />
                                <span className={`badge ${returnRequest.data.status === 'Assigned' ? 'bg-primary' : 'bg-warning'}`}>
                                    {returnRequest.status}
                                </span>
                            </p>
                        </Col>
                    </Row>
                    {/* </Card> */}

                    <h5 className="mt-4 mb-3">User Information</h5>
                    {/* <Card className="mb-4 p-3 shadow-sm"> */}
                    <Row className="g-2 p-2"> {/* Added g-2 for gap */}
                        <Col md={12}>
                            <p className="mb-1"><strong>User</strong><br />{returnRequest?.assignedTo?.data?.firstName}</p>
                            <p className="mb-1"><strong>Email</strong><br />{returnRequest?.assignedTo?.data?.email}</p>
                            <p className="mb-0"><strong>Club Office</strong><br />{returnRequest?.assignedTo?.data?.clubOffice || 'N/A'}</p>
                        </Col>
                    </Row>
                    {/* </Card> */}

                    <h5 className="mt-4 mb-3">Request Details</h5>
                    {/* <Card className="mb-4 p-3 shadow-sm"> */}
                    <Row className="g-2 p-2"> {/* Added g-2 for gap */}
                        <Col md={6}>
                            <p className="mb-1"><strong>Request Type</strong><br /><UilFileSearchAlt size="16" className="me-1" />{returnRequest?.lastLogId?.data?.reqType ?? "N/A"}</p>
                        </Col>
                        <Col md={6}>
                            <p className="mb-1"><strong>Request Date</strong><br />{returnRequest?.lastLogId?.createdAt}</p>
                        </Col>
                    </Row>
                    {returnRequest?.lastLogId?.data?.severity && (
                        <p className="mb-2">
                            <strong>Severity:</strong><br />
                            {returnRequest.lastLogId.data.severity}
                        </p>
                    )}

                    {returnRequest?.lastLogId?.data?.imageUrl && (
                        <div className="mb-3">
                            <strong>Attached Image:</strong><br />
                            <img
                                src={returnRequest.lastLogId.data.imageUrl}
                                alt="Return Request Attachment"
                                style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'contain', border: '1px solid #ccc', borderRadius: '4px' }}
                            />
                        </div>
                    )}
                    <Form.Group className="mb-1 mt-3"> {/* Added mt-3 for spacing */}
                        <Form.Label><strong>User Comment</strong></Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={returnRequest?.lastLogId?.data?.comments}
                            readOnly
                            disabled
                            className=""
                        />
                    </Form.Group>
                    {/* </Card> */}
                </div>

            </Modal.Body>
            <Modal.Footer className="justify-content-end"> {/* Align footer buttons to the end */}
                <Button variant="secondary" onClick={onClose} disabled={isAccepting}>
                    Close
                </Button>
                <Button variant="primary" onClick={handleAcceptReturn} disabled={isAccepting}>
                    {isAccepting ? 'Accepting...' : 'Accept'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ReturnRequestReviewModal;
