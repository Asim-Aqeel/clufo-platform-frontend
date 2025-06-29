import { faLightbulb } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { UilTrashAlt } from "@iconscout/react-unicons";
import Button from "components/base/Button";
import Unicon from "components/base/Unicon";
import { apiCall } from "helpers/api";
import { useState } from "react";
import { Form, Row, Col, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const TeamAssignment = () => {
    const navigate = useNavigate();
    const [rules, setRules] = useState([
        { id: 1, type1: "", value: "", type2: "", valid: true },
    ]);

    const addRule = () => {
        setRules([...rules, { id: rules.length + 1, type1: "", value: "", type2: "", valid: true }]);
    };

    const removeRule = (id: any) => {
        setRules(rules.filter(rule => rule.id !== id));
    };

    const handleRuleChange = (id: any, field: any, value: any) => {
        setRules(rules.map(rule =>
            rule.id === id ? { ...rule, [field]: value } : rule
        ));
    };

    const validateRules = () => {
        let allValid = true;
        const updated = rules.map(rule => {
            const isValid = rule.type1 && rule.value && rule.type2;
            if (!isValid) allValid = false;
            return { ...rule, valid: isValid } as any
        });
        setRules(updated);
        return allValid;
    };

    const handleSaveChanges = async () => {
        if (validateRules()) {
            try {
                const result = await apiCall('/api/team/assignment', {
                    method: 'POST',
                    body: rules,
                    // token: yourAuthToken, // optional
                });
                console.log("Submitted data:", rules);
                console.log('Success:', result);
                navigate('/apps/teams/list')
            } catch (error: any) {
                console.log('Error submitting:', error);
                alert(error.message || 'Submission failed');
            }
        } else {
            console.warn("Fix validation errors before submitting.");
        }
    };

    const teamMembersData = [
        { name: "Kathryn Murphy", age: "17Y", avatar: "https://i.pravatar.cc/50?img=1" },
        { name: "Sylas Preston", age: "17Y", avatar: "https://i.pravatar.cc/50?img=2" },
    ];

    return (
        <div className="mb-9">
            <h2 className="mb-4">Team Assignment</h2>
            <Row className="g-4">
                <Col lg={8} xxl={9}>
                    <div className="bg-white p-5 rounded-3 mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="mb-0">Team Assignment Rules</h5>
                            <Button variant="primary" onClick={addRule}>
                                Add Rule
                            </Button>
                        </div>

                        {rules.map((rule) => (
                            <Row className="g-3 mb-3 align-items-end" key={rule.id}>
                                <Col md={3}>
                                    <Form.Select
                                        name="type1"
                                        value={rule.type1}
                                        isInvalid={!rule.valid && !rule.type1}
                                        onChange={(e) => handleRuleChange(rule.id, 'type1', e.target.value)}
                                    >
                                        <option value="">Select Type</option>
                                        <option value="age">Age</option>
                                    </Form.Select>
                                </Col>

                                <Col md={3}>
                                    <Form.Control
                                        type="text"
                                        name="value"
                                        placeholder="e.g. 18"
                                        value={rule.value}
                                        isInvalid={!rule.valid && !rule.value}
                                        onChange={(e) => handleRuleChange(rule.id, 'value', e.target.value)}
                                    />
                                </Col>

                                <Col md={4}>
                                    <Form.Control
                                        type="text"
                                        name="type2"
                                        placeholder="Target Team"
                                        value={rule.type2}
                                        isInvalid={!rule.valid && !rule.type2}
                                        onChange={(e) => handleRuleChange(rule.id, 'type2', e.target.value)}
                                    />
                                </Col>

                                <Col md={2} className="d-flex justify-content-between align-items-center">
                                    <Button variant="link" onClick={() => removeRule(rule.id)}>
                                        <Unicon icon={UilTrashAlt} />
                                    </Button>
                                </Col>
                            </Row>
                        ))}

                        <div className="d-flex justify-content-between align-items-center mt-5">
                            <div>
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={validateRules}>
                                    Recalculate
                                </Button>
                                <Button variant="outline-primary" className="px-4 py-2">
                                    Preview Grouping
                                </Button>
                            </div>
                            <Button variant="primary" className="px-4 py-2" onClick={handleSaveChanges}>
                                Save Changes
                            </Button>
                        </div>
                    </div>

                    <Row className="g-4">
                        <Col md={6}>
                            <div className="bg-white p-4 rounded-3">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="mb-0">Youth Team</h6>
                                    <Badge bg="primary" className="rounded-pill px-3 py-2">
                                        {teamMembersData.length} Members
                                    </Badge>
                                </div>
                                <ul className="list-unstyled">
                                    {teamMembersData.map((member, index) => (
                                        <li key={index} className="d-flex align-items-center mb-3">
                                            <img
                                                src={member.avatar}
                                                alt={member.name}
                                                className="rounded-circle me-3"
                                                style={{ width: '40px', height: '40px' }}
                                            />
                                            <div className="flex-grow-1">
                                                <h6 className="mb-0">{member.name}</h6>
                                            </div>
                                            <span className="text-muted">{member.age}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className="bg-white p-4 rounded-3">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h6 className="mb-0">Youth Team</h6>
                                    <Badge bg="primary" className="rounded-pill px-3 py-2">
                                        3 Members
                                    </Badge>
                                </div>
                                <ul className="list-unstyled">
                                    {teamMembersData.slice(0, 3).map((member, index) => (
                                        <li key={index} className="d-flex align-items-center mb-3">
                                            <img
                                                src={member.avatar}
                                                alt={member.name}
                                                className="rounded-circle me-3"
                                                style={{ width: '40px', height: '40px' }}
                                            />
                                            <div className="flex-grow-1">
                                                <h6 className="mb-0">{member.name}</h6>
                                            </div>
                                            <span className="text-muted">{member.age}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Col>

                <Col lg={4} xxl={3}>
                    <div className="bg-soft-primary p-4 rounded-3 h-100">
                        <div className="d-flex align-items-center mb-3">
                            <span className="icon-wrapper me-2 fs-5 ">
                                {/* <i className="fas fa-lightbulb text-primary"></i> */}
                                <FontAwesomeIcon icon={faLightbulb} />
                            </span>
                            <h5 className="mb-0 text-primary fw-bold">Tips adding team</h5>
                        </div>
                        <ul className="text-400 fs-8">
                            <li className="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                            <li className="mb-2">Sed ut ante quis velit sodales interdum at vel elit.</li>
                            <li className="mb-2">Nunc dictum nibh vitae ipsum sodales pharetra finibus sit amet quam.</li>
                            <li>Donec ut dui id diam dapibus fringilla.</li>
                        </ul>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default TeamAssignment;
