import React, { useState } from 'react'; // Import useState
import { Modal, Card, Row, Col, Button, Image, Alert, Form } from 'react-bootstrap';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    // Update onConfirm to accept an object with the data
    onConfirm: any,
    item: any;
}

const ReturnConfirmationModal: React.FC<Props> = ({ isOpen, onClose, onConfirm, item }) => {
    if (!item) return null;

    // State for the checkbox and textarea
    const [isItemConditionConfirmed, setIsItemConditionConfirmed] = useState(false);
    const [returnComment, setReturnComment] = useState('');

    const formatDate = (dateString?: string) =>
        dateString
            ? new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
            : 'N/A';

    // Handler for the Confirm Return button click
    const handleConfirm = () => {
        onConfirm({
            confirmationCheck:isItemConditionConfirmed,
            comments:returnComment,
            reqType: "Return"
        });
    };

    return (
        <Modal show={isOpen} onHide={onClose} centered>
            <Card className="shadow-lg p-4" style={{ maxWidth: 500, borderRadius: 15 }}>
                <Card.Body>
                    <Card.Title className="text-center mb-4 fs-5 fw-bold">Confirm Return</Card.Title>
                    <Row className="align-items-center mb-3">
                        <Col xs={4}>
                            <Image src={item?.data?.imageUrl || 'https://placehold.co/100x100'} alt={item?.data?.itemName} rounded fluid />
                        </Col>
                        <Col xs={8}>
                            <h5 className="mb-0 fw-semibold">{item?.data?.itemName}</h5>
                            <p className="text-muted m-0">
                                <small>Serial: {item?.data?.serialNumber}</small>
                            </p>
                            <p className="text-muted m-0">
                                <small>Assigned: {formatDate(item?.assignedDate)}</small>
                            </p>
                        </Col>
                    </Row>
                    <div className="my-3 ">
                        {/* First Alert: Background changed to light gray, text to black, font weight reduced */}
                        <Alert
                            variant="secondary"
                            className="text-center border-0"
                            style={{ backgroundColor: '#e9ecef', color: 'black', fontWeight: 300 }}
                        >
                            You are about to return this item. Please confirm that the item is in good condition and complete the return process.
                        </Alert>

                        <div className="mb-3">
                            <Form.Check
                                type="checkbox"
                                id="itemCondition"
                                label={
                                    <span className="fw-bold">Item Condition Confirmation</span>
                                }
                                checked={isItemConditionConfirmed} // Bind checked state
                                onChange={(e) => setIsItemConditionConfirmed(e.target.checked)} // Update state on change
                            />
                            <p className="text-muted ms-4" style={{ fontSize: '0.9rem' }}>
                                I confirm that this item is free of damages and all parts/accessories are included
                            </p>
                        </div>

                        <Form.Group className="mb-3" controlId="returnComment">
                            <Form.Label className="fw-bold">Comment</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Provide any additional details about the return"
                                value={returnComment} // Bind value state
                                onChange={(e) => setReturnComment(e.target.value)} // Update state on change
                            />
                        </Form.Group>

                        {/* Second Alert: Background changed to light gray, text to black, font weight reduced */}
                        <Alert
                            variant="secondary"
                            className="text-center border-0 "
                            style={{ backgroundColor: '#e9ecef', color: 'black', fontWeight: 300 }}
                        >
                            <h6 className="fw-bold mb-1">Return Process</h6>
                            <p className="m-0" style={{ fontSize: '0.9rem' }}>
                                Once submitted, the item status will be updated to "Pending Return" until reviewed by an admin.
                            </p>
                        </Alert>
                    </div>
                    <Row className="g-2 mb-3">
                        <Col>
                            <Button
                                className="w-100 py-2 fw-semibold"
                                style={{ backgroundColor: '#6f42c1', borderRadius: 8 }}
                                onClick={handleConfirm} // Call the new handler
                                disabled={!isItemConditionConfirmed}
                            >
                                <i className="bi bi-check-circle-fill me-2" /> Confirm Return
                            </Button>
                        </Col>
                        <Col>
                            <Button className="w-100 py-2 fw-semibold" style={{ borderRadius: 8 }} onClick={onClose}>
                                Cancel
                            </Button>
                        </Col>
                    </Row>
                </Card.Body>
            </Card>
        </Modal>
    );
};

export default ReturnConfirmationModal;