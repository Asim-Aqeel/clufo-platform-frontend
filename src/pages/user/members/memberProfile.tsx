// UserProfile.tsx — CHUNK 1 of 2
import React from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Card, Row, Col, Image, Stack,Button,Badge  } from 'react-bootstrap'
import UilEnvelope from '@iconscout/react-unicons/icons/uil-envelope'
import UilPhone from '@iconscout/react-unicons/icons/uil-phone'
import Flag from 'react-world-flags'
import { UilUser } from '@iconscout/react-unicons'
import './UserProfile.scss'
import UserInventoryCard from './userInventoryCard'


/** Shape of your incoming data */
interface MemberData {
  firstName: string
  lastName: string
  birthday: string         // ISO date string
  nationality: string      // e.g. 'DE'
  phoneCountry?: string
  phone: string
  ssnCountry?: string
  ssn: string
  iban: string
  email: string
  playerPosition: string
  playerTeam: string
  membershipType: string
  membershipExpire: string // ISO date
  paymentStatus: 'Paid' | 'Pending' | 'Overdue'
  imageUrl: string
}

interface LocationState {
  data: MemberData
}

const UserProfile: React.FC = () => {
  const location = useLocation<LocationState>()
  const navigate = useNavigate();
  const profileState = location.state
  console.log(profileState.selectedMember,"profileState")
  const profile = profileState?.selectedMember
  let memberId = profileState._id

  if (!profile?.firstName) {
    return <div className="p-4 text-center">No profile data available.</div>
  }

  // Full name
  const fullName = `${profile.firstName} ${profile.lastName}`

  // Birthday formatting & age calculation
  const birth = new Date(profile.birthday)
  const today = new Date()
  let ageYears = today.getFullYear() - birth.getFullYear()
  let ageMonths = today.getMonth() - birth.getMonth()
  let ageDays = today.getDate() - birth.getDate()
  if (ageDays < 0) {
    ageMonths--
    ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate()
  }
  if (ageMonths < 0) {
    ageYears--
    ageMonths += 12
  }
  const formattedBirthday = birth.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // badge variant
  const paymentVariant = {
    Paid: 'success',
    Pending: 'warning',
    Overdue: 'danger',
  }[profile.paymentStatus]

  const handleProfileEdit=(profile:any)=>{
  navigate('/members/create-member', {
    state: { _id: memberId, data: profile }
  });
  }

  console.log(profileState,"profileState")

  return (
    <div className="user-profile container py-4">
      {/* Header */}
      <Row className="mb-4 align-items-center">
        <Col><h2>{profileState?.selectedMember?.memberParentId? ` Kids Profile`:`User Profile`}</h2></Col>
        <Col className="text-end">
          <Button className="btn-purple me-2" onClick={()=>handleProfileEdit(profile)}>Edit Profile</Button>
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
                    <Image
                      src={profile.imageUrl}
                      roundedCircle
                      className="profile-image mb-4"
                    />
                    <Badge className="crown-badge">
                      <UilUser />
                    </Badge>
                  </div>

                  <div className="d-flex justify-content-between align-items-start gap-6">
                    <div className="profile-details ">
                      <h4 className="profile-name mb-4">
                        {fullName}{' '}
                        <Flag code={profile.nationality} className="flag-icon" />
                      </h4>
                      <p className="mb-1">
                        <i className="bi bi-envelope me-2 mb-4"></i>
                        {profile.email}
                      </p>
                      <p className="mb-1">
                        <i className="bi bi-telephone me-2 mb-4"></i>
                        {profile.phoneCountry ? `+${profile.phoneCountry} ` : ''}{profile.phone}
                      </p>
                      <p className="mb-1 mb-4">
                        <strong>Birthday:</strong> {formattedBirthday}
                      </p>
                    </div>

                    <div className="text-end age-block">
                      <p className="text-muted mb-1">Age</p>
                      <p className="fw-semibold mb-0">
                        {ageYears}Y {ageMonths}M {ageDays}D
                      </p>
                    </div>
                  </div>
                </Col>
              </Row>

              <Row className="mb-2">
                <Col className="pe-1">
                  <strong>ABN:</strong> {profile.iban}
                </Col>
                <Col className="ps-1 text-end">
                  <strong>SSN(AHV):</strong> {profile.ssn}
                </Col>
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
                <h4 className="mb-0">Player Stats</h4>
                <a href="#" className="view-all">View All</a>
              </div>
              <Row className="mb-3 stats-info">
                <Col>
                  <small className="text-muted">Player Role:</small>{' '}
                  <span className="fw-semibold">{profile.playerPosition}</span>
                </Col>
                <Col className="text-end">
                  <small className="text-muted">Team:</small>{' '}
                  <span className="fw-semibold">{profile.playerTeam}</span>
                </Col>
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
                <h4 className="mb-0">Team Assignments History</h4>
                <a href="#" className="view-all">View All</a>
              </div>
              <Row className="history-row align-items-center py-2">
                <Col><small>13th Jun 2025</small></Col>
                <Col className="text-end"><small>Assign to Under 19 Male Team</small></Col>
              </Row>
              <hr />
              <Row className="history-row align-items-center py-2">
                <Col><small>14th Jun 2025</small></Col>
                <Col className="text-end"><small>Assign to Under 21 Mixed Team</small></Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column */}
        <Col md={8}>
          {/* Next Event */}
          {profileState?.selectedMember?.memberParentId?<ParentsInformation/>:  <Card className="mb-4 event-card">
            <Card.Body>
              <h4
                className="mb-4"
                style={{
                  borderBottom: '2px solid #dee2e6',
                  paddingBottom: '0.5rem'
                }}
              >
                {profile.firstName.charAt(0)}. {profile.lastName} Next Assign Event
              </h4>
              <Row className="align-items-start">
                <Col xs={6} className="border-end pe-4">
                  <div className="text-muted small">13th Jun 2025</div>
                  <div className="fw-bold my-1">MC Milan vs. Club B</div>
                  <div className="text-muted small">8.30PM – Eden Park</div>
                </Col>
                <Col xs={6} className="ps-4">
                  <div className="text-muted small">14th Jun 2025</div>
                  <div className="fw-bold my-1">MC Milan vs. Club C</div>
                  <div className="text-muted small">9.00PM – Arena X</div>
                </Col>
              </Row>
            </Card.Body>
          </Card>}
        

          

          {/* Document */}
          <Card className="mb-4 document-card">
            <Card.Body>
              <h4 className="mb-2">Document</h4>
              <p className="text-muted mb-3">{fullName} uploaded documents</p>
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
              <h4
                className="mb-4"
                style={{
                  borderBottom: '2px solid #dee2e6',
                  paddingBottom: '0.5rem',
                }}
              >
                Financial
              </h4>

              <Row className="mb-3 align-items-center">
                <Col xs={6}>
                  <small className="text-muted d-block">Last invoice amount</small>
                  <div className="fw-bold">£10,000.00</div>
                </Col>
                <Col
                  xs={6}
                  className="d-flex align-items-center justify-content-between"
                >
                  <div>
                    <small className="text-muted d-block">Last invoice #</small>
                    <div className="fw-bold">CA21851</div>
                  </div>
                  <Button
                    variant="light"
                    className="p-2 me-2"
                    style={{ borderRadius: '50%' }}
                  >
                    <i className="bi bi-file-earmark-text"></i>
                  </Button>
                  <Badge bg={paymentVariant} pill>
                    {profile.paymentStatus}
                  </Badge>
                </Col>
              </Row>

              <hr />

              <Row className="align-items-center">
                <Col xs={6}>
                  <small className="text-muted d-block">Next invoice date</small>
                  <div className="text-primary fw-bold">
                    {new Date(profile.membershipExpire).toLocaleDateString('en-GB')}
                  </div>
                </Col>
                <Col xs={6} className="text-end">
                  <small className="text-muted text-decoration-underline d-block mb-1">
                    Membership stats
                  </small>
                  <Badge bg="info" pill>
                    {profile.membershipType}
                  </Badge>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Assignments */}
          {/* <Card className="mb-4 assignments-card">
            <Card.Body>
              <h4
                className="mb-4"
                style={{
                  borderBottom: '2px solid #dee2e6',
                  paddingBottom: '0.5rem'
                }}
              >
                Assignments
              </h4>
              <Row className="align-items-start">
                <Col xs={6} className="border-end pe-4">
                  <small className="text-muted">Volunteer Roles</small>
                  <div className="fw-bold mt-1">Score uploader</div>
                </Col>
                <Col xs={6} className="ps-4">
                  <small className="text-muted">Inventory</small>
                  <div className="d-flex mt-2">
                    <div className="text-center me-4">
                      <Image
                        src="/path/to/ball.png"
                        roundedCircle
                        style={{ width: '60px', height: '60px' }}
                      />
                      <div className="fw-bold mt-2">Ball</div>
                    </div>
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
          </Card> */}
          <UserInventoryCard userProfile={profileState}/>
        </Col>
      </Row>
    </div>
  )
}

const ParentsInformation: React.FC=()=>{
  return  (
    <Card className="mb-4">
      <Card.Body>
        <h4 className="mb-4" style={{ paddingBottom: '0.5rem' }}>
          Parents Information
        </h4>

        <Row className="">
          {/* Primary Guardian */}
          <Col xs={6} className="border-end pe-4">
            <div className='d-flex flex-column'>
              <div className='d-flex gap-6 mb-4'>
              {/* <Image
                src="/path/to/sara.jpg"
                roundedCircle
                width={64}
                height={64}
                alt="Sara Johnson"
              /> */}

              <UilUser fill='' width={40} height={40}/>

              <div>
                <div className="fw-bold">Sara Johnson</div>
                <div className="text-muted small">Primary Guardian</div>
              </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <UilEnvelope size="18" className="me-2" />
                <a href="mailto:info@yourdomain.co.uk">info@yourdomain.co.uk</a>
              </div>

              <div className="d-flex align-items-center">
                <UilPhone size="18" className="me-2" />
                <a href="tel:+44123456789">+44 123 456 789</a>
              </div>
            </div>
          </Col>

          {/* Emergency Contacts */}
          <Col xs={6} className="ps-4">
            <Stack gap={3}>
              <div className="fw-bold">Emergency Contact</div>

              <div>
                <div className="fw-bold">Neli Patel</div>
                <div className="text-muted small">Grand Mom</div>
                <div className="d-flex align-items-center">
                  <UilPhone size="18" className="me-2" />
                  <a href="tel:+44123456789">+44 123 456 789</a>
                </div>
              </div>

              <div>
                <div className="fw-bold">Paul Silva</div>
                <div className="text-muted small">Father</div>
                <div className="d-flex align-items-center">
                  <UilPhone size="18" className="me-2" />
                  <a href="tel:+44123456789">+44 123 456 789</a>
                </div>
              </div>
            </Stack>
          </Col>
        </Row>
      </Card.Body>
    </Card>)
}

export default UserProfile
