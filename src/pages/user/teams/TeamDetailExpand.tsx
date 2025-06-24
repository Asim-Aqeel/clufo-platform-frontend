import { Col, Row } from 'react-bootstrap'
import png1 from "../../../assets/img/teams/1.png"
import png2 from "../../../assets/img/teams/2.png"
import TeamDetailList from './TeamDetailList'
import EmptyState from 'components/base/genericNoRecords'
import { UilBox } from '@iconscout/react-unicons'

const TeamDetailExpand = ({ subTeam }: { subTeam: any }) => {
    return (
        <>
            {subTeam ? (
                <div>
                                <Row className="py-2"
                style={{
                    // minHeight: '600px',
                    transition: 'all 0.2s ease',
                }}
                
            >
                <Col className='p-0'>
                    <h5 className="text-muted mb-1">{subTeam?.data?.publicDisplayName}</h5>
                    <h4 className="fw-semibold">{subTeam?.data?.teamName}</h4>
                </Col>

                <Col md={2} className="d-flex ">
                    <img
                        src={png2}
                        alt="Coach"
                        className="me-3 rounded-circle"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                    />
                    <div>
                        <h6 className="mb-1 text-muted">{subTeam?.data?.assignRole}</h6>
                        <p className="mb-0 fw-medium small">{subTeam?.memberId?.data?.firstName + " " + subTeam?.memberId?.data?.lastName}</p>
                    </div>
                </Col>
            </Row >
            <Row>
                <TeamDetailList subTeamId={subTeam?._id}/>
            </Row>
                </div>
            ): (                <div className='bg-white'>
                    <EmptyState
                    icon={<UilBox size={48} />}
                    message="No subteam to display"
                /> 
                </div>)}

        </>

    )
}

export default TeamDetailExpand