import React from 'react';
import { Card, Button, Row, Col, Image, Badge } from 'react-bootstrap';
import Flag from 'react-world-flags';
import './UserProfile.scss';
import { UilUser } from '@iconscout/react-unicons';

const UserProfile = () => (
  <div className="user-profile container py-4">
    {/* Header */}
    <Row className="mb-4 align-items-center">
      <Col><h2>User Profile</h2></Col>
      <Col className="text-end">
        <Button className="btn-purple me-2">Edit Profile</Button>
        <Button variant="outline-secondary" className="me-2">Offboard Member</Button>
        <Button variant="outline-secondary">Register with Federation</Button>
      </Col>
    </Row>

    <Row>
      {/* Left Column */}
      <Col md={4}>
        {/* Profile Card */}
        <Card className="mb-4 profile-card">
          <Card.Body>
            <Row>
              <Col xs="auto">
                <div className="position-relative profile-img-wrapper">
                  <Image src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" roundedCircle className="profile-image mb-4" />
                  <Badge className="crown-badge">
                    <UilUser/>
                  </Badge>
                </div>
                <div className="d-flex justify-content-between align-items-start">
                  <div className="profile-details me-13">
                    <h4 className="profile-name mb-4">Jeewan Pauly <Flag code="DE" className="flag-icon" /></h4>
                    <p className="mb-1"><i className="bi bi-envelope me-2 mb-4"></i>info@yourdomain.co.uk</p>
                    <p className="mb-1"><i className="bi bi-telephone me-2 mb-4"></i>+44 123 456 789</p>
                    <p className="mb-1 mb-4"><strong>Birthday:</strong> 12th June 1986</p>
                    
                  </div>
                  
                  <div className="text-end age-block">
                    <p className="text-muted mb-1">Age</p>
                    <p className="fw-semibold mb-0">1D 3M 3BY</p>
                  </div>
                </div>
              </Col>
              <Col>
                
              </Col>
              <Row className="mb-2 ">
                      <Col className="pe-1"><strong>ABN:</strong> 44 123 456 789</Col>
                      <Col className="ps-1  text-end "><strong>SSN(AHV):</strong> 44 123 456 789</Col>
                    </Row>
            </Row>
            <Button variant="link" className="edit-btn">
              <i className="bi bi-pencil"></i>
            </Button>
          </Card.Body>
        </Card>

        {/* Player Stats */}
        <Card className="mb-4 stats-card">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Player Stats</h6>
              <a href="#" className="view-all">View All</a>
            </div>
            <Row className="mb-3 stats-info">
              <Col><small className="text-muted">Player Role:</small> <span className="fw-semibold">Midfielder</span></Col>
              <Col className="text-end"><small className="text-muted">Team:</small> <span className="fw-semibold">U24-A</span></Col>
            </Row>
            <Row className="stats-values">
              <Col>
                <h5 className="mb-0">12</h5>
                <small className="text-muted">Goals</small>
              </Col>
              <Col>
                <h5 className="mb-0">24</h5>
                <small className="text-muted">Total Pass</small>
              </Col>
              <Col>
                <h5 className="mb-0">00</h5>
                <small className="text-muted">Red Card</small>
              </Col>
              <Col>
                <h5 className="mb-0">01</h5>
                <small className="text-muted">Yellow Card</small>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Team History */}
        <Card className="mb-4 history-card">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0">Team Assignments History</h6>
              <a href="#" className="view-all">View All</a>
            </div>
            <Row className="history-row align-items-center py-2">
              <Col><small>13th Jun 2025</small></Col>
              <Col className="text-end"><small>Assign to Under 19 Male Team</small></Col>
            </Row>
            <hr />
            <Row className="history-row align-items-center py-2">
              <Col><small>13th Jun 2025</small></Col>
              <Col className="text-end"><small>Assign to Under 19 Male Team</small></Col>
            </Row>
          </Card.Body>
        </Card>
      </Col>

      {/* Right Column */}
      <Col md={8}>
        {/* Next Event */}
        <Card className="mb-4 event-card">
  <Card.Body>
    {/* Underlined header */}
    <h6
      className="mb-4"
      style={{
        borderBottom: '2px solid #dee2e6',
        paddingBottom: '0.5rem'
      }}
    >
      Jeewan P. Next Assign Event
    </h6>

    <Row className="align-items-start">
      {/* First column */}
      <Col xs={6} className="border-end pe-4">
        <div className="text-muted small">13th Jun 2025</div>
        <div className="fw-bold my-1">MC Milan vs. Club B</div>
        <div className="text-muted small">8.30PM – Eden Park</div>
      </Col>

      {/* Second column */}
      <Col xs={6} className="ps-4">
        <div className="text-muted small">14th Jun 2025</div>
        <div className="fw-bold my-1">MC Milan vs. Club B</div>
        <div className="text-muted small">8.30PM – Eden Park</div>
      </Col>
    </Row>
  </Card.Body>
</Card>

        {/* Document */}
        <Card className="mb-4 document-card">
          <Card.Body>
            <h6 className="mb-2">Document</h6>
            <p className="text-muted mb-3">Jeewan P. uploaded documents</p>
            <Row className="gx-4">
              <Col xs={6} className="text-center">
                <Image src="/path/to/medical-cert.jpg" thumbnail className="doc-image mb-2" />
                <p className="mb-0">Medical Certificate</p>
              </Col>
              <Col xs={6} className="text-center">
                <Image src="/path/to/id-doc.jpg" thumbnail className="doc-image mb-2" />
                <p className="mb-0">ID Documents</p>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Financial */}
        <Card className="mb-4 financial-card">
  <Card.Body>
    {/* UNDERLINED HEADER */}
    <h6
      className="mb-4"
      style={{
        borderBottom: '2px solid #dee2e6',
        paddingBottom: '0.5rem',
      }}
    >
      Financial
    </h6>

    {/* TOP ROW: Last invoice amount + # + icon + Paid badge */}
    <Row className="mb-3 align-items-center">
      {/* Amount */}
      <Col xs={6}>
        <small className="text-muted d-block">Last invoice amount</small>
        <div className="fw-bold">£10,000.00</div>
      </Col>

      {/* Invoice # + icon + badge */}
      <Col
        xs={6}
        className="d-flex align-items-center justify-content-between"
      >
        <div>
          <small className="text-muted d-block">Last invoice #</small>
          <div className="fw-bold">CA21851</div>
        </div>
        {/* document icon */}
        <Button
          variant="light"
          className="p-2 me-2"
          style={{ borderRadius: '50%' }}
        >
          <i className="bi bi-file-earmark-text"></i>
        </Button>
        {/* Paid badge */}
        <Badge bg="success" pill>
          Paid
        </Badge>
      </Col>
    </Row>

    <hr />

    {/* BOTTOM ROW: Next date + Membership stats */}
    <Row className="align-items-center">
      {/* Next invoice date */}
      <Col xs={6}>
        <small className="text-muted d-block">Next invoice date</small>
        <div className="text-primary fw-bold">21/07/2025</div>
      </Col>

      {/* Membership stats */}
      <Col xs={6} className="text-end">
        <small className="text-muted text-decoration-underline d-block mb-1">
          Membership stats
        </small>
        <Badge bg="info" pill>
          Active
        </Badge>
      </Col>
    </Row>
  </Card.Body>
</Card>


        {/* Assignments */}
        <Card className="mb-4 assignments-card">
  <Card.Body>
    {/* Underlined header */}
    <h6
      className="mb-4"
      style={{
        borderBottom: '2px solid #dee2e6',
        paddingBottom: '0.5rem'
      }}
    >
      Assignments
    </h6>

    <Row className="align-items-start">
      {/* Left column: Roles */}
      <Col xs={6} className="border-end pe-4">
        <small className="text-muted">Volunteer Roles</small>
        <div className="fw-bold mt-1">Score uploader</div>
      </Col>

      {/* Right column: Inventory */}
      <Col xs={6} className="ps-4">
        <small className="text-muted">Inventory</small>
        <div className="d-flex mt-2">
          {/* Ball */}
          <div className="text-center me-4">
            <Image
              src="/path/to/ball.png"
              roundedCircle
              style={{ width: '60px', height: '60px' }}
            />
            <div className="fw-bold mt-2">Ball</div>
          </div>
          {/* Cone */}
          <div className="text-center">
            <Image
              src="/path/to/cone.png"
              roundedCircle
              style={{ width: '60px', height: '60px' }}
            />
            <div className="fw-bold mt-2">Cone</div>
          </div>
        </div>
      </Col>
    </Row>
  </Card.Body>
</Card>

      </Col>
    </Row>
  </div>
);

export default UserProfile;