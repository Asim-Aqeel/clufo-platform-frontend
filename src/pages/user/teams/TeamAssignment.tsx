// TeamAssignment.js
import Button from "components/base/Button"; // Assuming your custom button
import { useState } from "react";
import { Form, Row, Col, Badge } from "react-bootstrap"; // Import Badge

const TeamAssignment = () => {
  // State for team assignment rules
  const [rules, setRules] = useState([
    { id: 1, type1: "", value: "18", type2: "Youth Team" }, // Initial rule
  ]);

  const addRule = () => {
    setRules([...rules, { id: rules.length + 1, type1: "", value: "", type2: "" }]);
  };

  const removeRule = (id) => {
    setRules(rules.filter(rule => rule.id !== id));
  };

  const handleRuleChange = (id, field, value) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, [field]: value } : rule
    ));
  };

  // Dummy data for team members for demonstration
  const teamMembersData = [
    {
      name: "Kathryn Murphy",
      age: "17Y",
      avatar: "https://i.pravatar.cc/50?img=1", // Placeholder avatar
    },
    {
      name: "Sylas Preston",
      age: "17Y",
      avatar: "https://i.pravatar.cc/50?img=2", // Placeholder avatar
    },
  ];

  return (
    <div className="mb-9">
      <h2 className="mb-4">Team Assignment</h2> {/* Main page title */}
      <Row className="g-4"> {/* g-4 for consistent spacing between major sections */}
        <Col lg={8} xxl={7}>
          {/* Team Assignment Rules Card */}
          <div className="bg-white p-5 rounded-3 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="mb-0">Team Assignment Rules</h5>
              <Button variant="primary" onClick={addRule}>
                Add Rule
              </Button>
            </div>

            {rules.map((rule, index) => (
              <Row className="g-3 mb-3 align-items-end" key={rule.id}>
                <Col md={3}>
                  <Form.Select
                    name="type1"
                    value={rule.type1}
                    onChange={(e) => handleRuleChange(rule.id, 'type1', e.target.value)}
                  >
                    <option value="">Age</option>
                    <option value="age">Age</option>
                    {/* Add more options */}
                  </Form.Select>
                </Col>
                <Col md={3}>
                  <Form.Select
                    name="value1"
                    value={rule.value1}
                    onChange={(e) => handleRuleChange(rule.id, 'value1', e.target.value)}
                  >
                    <option value="">Age</option>
                    <option value="val1">Value 1</option>
                    {/* Add more options */}
                  </Form.Select>
                </Col>
                <Col md={2}>
                  <Form.Control
                    type="text"
                    name="value"
                    placeholder="18"
                    value={rule.value}
                    onChange={(e) => handleRuleChange(rule.id, 'value', e.target.value)}
                  />
                </Col>
                <Col md={3}>
                  <Form.Control
                    type="text"
                    name="type2"
                    placeholder="Youth Team"
                    value={rule.type2}
                    onChange={(e) => handleRuleChange(rule.id, 'type2', e.target.value)}
                  />
                </Col>
                <Col md={1}>
                  <Button variant="link" className="text-danger p-0" onClick={() => removeRule(rule.id)}>
                    <i className="fas fa-trash-alt"></i>
                  </Button>
                </Col>
              </Row>
            ))}

            <div className="d-flex justify-content-between align-items-center mt-5">
              <div>
                <Button variant="outline-primary" className="me-2 px-4 py-2">
                  Recalculate
                </Button>
                <Button variant="outline-primary" className="px-4 py-2">
                  Preview Grouping
                </Button>
              </div>
              <Button variant="primary" className="px-4 py-2">
                Save Changes
              </Button>
            </div>
          </div>

          {/* Team Grouping Cards Section */}
          <Row className="g-4"> {/* Gutter for cards themselves */}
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
                  {/* Example for second card with 3 members */}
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

        {/* Tips adding team Card (reused) */}
        <Col lg={4} xxl={5}>
          <div className="bg-soft-primary p-4 rounded-3 h-100">
            <div className="d-flex align-items-center mb-3">
              <span className="icon-wrapper me-2 fs-5">
                <i className="fas fa-lightbulb text-primary"></i>
              </span>
              <h5 className="mb-0 text-primary fw-bold">Tips adding team</h5>
            </div>
            <ul className="list-unstyled text-400 fs-8">
              <li className="mb-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </li>
              <li className="mb-2">
                Sed ut ante quis velit sodales interdum at vel elit.
              </li>
              <li className="mb-2">
                Nunc dictum nibh vitae ipsum sodales pharetra finibus sit amet
                quam.
              </li>
              <li>Donec ut dui id diam dapibus fringilla.</li>
            </ul>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default TeamAssignment;