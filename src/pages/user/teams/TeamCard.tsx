import { UilAngleDown, UilAngleUp } from '@iconscout/react-unicons';
import RevealDropdown, { RevealDropdownTrigger } from 'components/base/RevealDropdown';
import ActionDropdownItems from 'components/common/ActionDropdownItems';
import { Button, Collapse, Form, Row, Card, Col } from 'react-bootstrap';
import TeamDetailExpand from './TeamDetailExpand';
import { useCallback, useEffect, useState } from 'react';
import { apiCall } from 'helpers/api';

const TeamsCard = ({ team, expandedCardIds, toggleCard }: { team: any, expandedCardIds: any, toggleCard: any }) => {
    const isExpanded = expandedCardIds.includes(team._id);
    const [subTeams, setSubTeams] = useState([]);
    const [selectedSubTeam, setSelectedSubTeam] = useState<any>(null);

        const fetchSubTeams = async () => {
            const result = await apiCall(`/api/club/sub-team?outer_FILTERS=teamId:${team._id}&reference=memberId`, {
                method: 'GET',
            });
            setSubTeams(result?.data)
            setSelectedSubTeam(result.data[0])
        };
    
        // 🔁 Call refresh when filters change
        useEffect(() => {
            fetchSubTeams(); // this triggers the API call with new filters
        }, []);

        
    return (
        <Card className="p-3 shadow-sm cursor-pointer d-flex justify-center" style={{ borderRadius: '0.5rem' }} onClick={() => toggleCard(team._id)}>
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
                value={selectedSubTeam?._id || ''}
                onChange={(e) => {
                    const selected = subTeams.find((team:any) => team._id === e.target.value);
                    setSelectedSubTeam(selected || null);
                }}
                >
                {subTeams.map((team: any) => (
                    <option key={team._id} value={team._id}>
                    {team.data?.publicDisplayName || team.data?.teamName || 'Unnamed Team'}
                    </option>
                ))}
                </Form.Select>

                    <RevealDropdownTrigger onClick={(e) => e.stopPropagation()}>
                        <RevealDropdown>
                            <ActionDropdownItems />
                        </RevealDropdown>
                    </RevealDropdownTrigger>
                </Col>
            </Row>

            {isExpanded && (
            <Collapse in={isExpanded}>
                <div className='px-5 py-2 cursor-default' onClick={(e) => e.stopPropagation()}>
                <TeamDetailExpand subTeam={selectedSubTeam} />
                </div>
            </Collapse>
            )}

        </Card>
    );
}

export default TeamsCard