import { UilAngleDown, UilAngleUp } from '@iconscout/react-unicons';
import RevealDropdown, { RevealDropdownTrigger } from 'components/base/RevealDropdown';
import ActionDropdownItems from 'components/common/ActionDropdownItems';
import { Button, Collapse, Form, Row, Card, Col } from 'react-bootstrap';
import TeamDetailExpand from './TeamDetailExpand';

const TeamsCard = ({ team, expandedCardIds, toggleCard }: { team: any, expandedCardIds: any, toggleCard: any }) => {
    const isExpanded = expandedCardIds.includes(team.id);
    return (
        <Card className="p-3 shadow-sm cursor-pointer d-flex justify-center" style={{ borderRadius: '0.5rem' }} onClick={() => toggleCard(team.id)}>
            <Row className="align-items-center justify-content-between">
                <Col xs="auto" className="flex-grow-1 d-flex align-items-center">
                    <h4 className="mb-0 text-dark fw-normal me-2">{team.data.publicDisplayName}</h4>
                    <Button
                        variant="link"
                        // onClick={() => toggleCard(report.id)}
                        className="p-0 d-flex align-items-center"
                    >
                        {isExpanded ? <UilAngleUp size="20" /> : <UilAngleDown size="20" />}
                    </Button>
                </Col>

                <Col xs="auto" className="d-flex align-items-center">
                    <Form.Select
                        aria-label="Select sub team"
                        className="me-2"
                        style={{ minWidth: '150px' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <option>Select sub team</option>
                        <option value="1">Sub Team A</option>
                        <option value="2">Sub Team B</option>
                        <option value="3">Sub Team C</option>
                    </Form.Select>

                    <RevealDropdownTrigger onClick={(e) => e.stopPropagation()}>
                        <RevealDropdown>
                            <ActionDropdownItems />
                        </RevealDropdown>
                    </RevealDropdownTrigger>
                </Col>
            </Row>

            <Collapse in={isExpanded}>
                <div className='px-5 py-2 cursor-default' onClick={(e) => e.stopPropagation()}>
                    <TeamDetailExpand />
                </div>
            </Collapse>

        </Card>
    );
}

export default TeamsCard