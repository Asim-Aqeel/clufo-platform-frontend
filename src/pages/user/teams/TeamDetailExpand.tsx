import { Col, Row } from 'react-bootstrap'
import png1 from "../../../assets/img/teams/1.png"
import png2 from "../../../assets/img/teams/2.png"
import TeamDetailList from './TeamDetailList'

const TeamDetailExpand = () => {
    return (
        <>
            <Row className="py-2"
                style={{
                    // minHeight: '600px',
                    transition: 'all 0.2s ease',
                }}
                
            >
                <Col className='p-0'>
                    <h5 className="text-muted mb-1">Under 19 Male</h5>
                    <h4 className="fw-semibold">U19-A</h4>
                </Col>

                <Col md={2} className="d-flex ">
                    <img
                        src={png2}
                        alt="Coach"
                        className="me-3 rounded-circle"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                    />
                    <div>
                        <h6 className="mb-1 text-muted">Coach</h6>
                        <p className="mb-0 fw-medium small">Kathryn Murphy</p>
                    </div>
                </Col>

                <Col md={2} className="d-flex ">
                    <img
                        src={png1}
                        alt="Coach"
                        className="me-3 rounded-circle"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                    />
                    <div>
                        <h6 className="mb-1 text-muted">Coach</h6>
                        <p className="mb-0 fw-medium small">Devon Lane</p>
                    </div>
                </Col>
            </Row >
            <Row>
                <TeamDetailList />
            </Row>
        </>

    )
}

export default TeamDetailExpand