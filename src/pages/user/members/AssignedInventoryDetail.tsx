import React from 'react';
import { Modal, Card, Row, Col, Button, Image } from 'react-bootstrap';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onReturn: () => void;
  onReport: () => void;
  item: any;
}

const AssignedInventoryDetail: React.FC<Props> = ({ isOpen, onClose, onReturn, onReport, item }) => {
  if (!item) return null;
  const formatDate = (dateString?: string) =>
    dateString
      ? new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
      : 'N/A';

  return (
    <Modal show={isOpen} onHide={onClose} centered>
      <Card className="shadow-lg p-4" style={{ maxWidth: 500, borderRadius: 15 }}>
        <Card.Body>
          <Card.Title className="text-center mb-4 fs-5 fw-bold">Assigned Item Details</Card.Title>
          <Row className="align-items-center mb-3">
            <Col xs={4}>
              <Image
                src={item?.data?.imageUrl || 'https://placehold.co/100x100'}
                alt={item?.data?.itemName}
                rounded
                fluid
              />
            </Col>
            <Col xs={8}>
              <h5 className="mb-0 fw-semibold">{item?.data?.itemName}</h5>
              <p className="text-muted mb-0">
                <small>Assigned: {formatDate(item?.assignedDate)}</small>
              </p>
            </Col>
          </Row>
          <div className="my-3 text-secondary">
            <p><strong>Serial:</strong> {item?.data?.serialNumber}</p>
            <p><strong>Item ID:</strong> {item?.data?.productNumber ?? 'N/A'}</p>
            <p><strong>Condition:</strong> {item?.data?.condition ?? 'N/A'}</p>
            <p><strong>Location:</strong> {item?.data?.location ?? 'N/A'}</p>
          </div>
          <Row className="g-2 mb-3">
            <Col>
              <Button
                className="w-100 py-2 fw-semibold"
                style={{ backgroundColor: '#6f42c1', borderRadius: 8 }}
                onClick={onReturn}
                disabled={item?.status!="Assigned"}

              >
                <i className="bi bi-arrow-return-left me-2" /> Return Item
              </Button>
            </Col>
            <Col>
              <Button
                className="w-100 py-2 fw-semibold"
                style={{ backgroundColor: '#6f42c1', borderRadius: 8 }}
                onClick={onReport}
                disabled={item?.status!="Assigned"}
              >
                <i className="bi bi-exclamation-triangle-fill me-2" /> Report Damage
              </Button>
            </Col>
          </Row>
          <div className="text-end mt-3">
            {/* <Card.Link href="#" className="text-secondary">View History</Card.Link> */}
          </div>
        </Card.Body>
      </Card>
    </Modal>
  );
};

export default AssignedInventoryDetail;
