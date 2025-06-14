// AddSubTeam.js (For "Add New Sub Team")
import Button from "components/base/Button";
import PhoenixReactRange from "components/forms/PhoenixReactRange";
import { useState } from "react";
import { Form, Row, Col } from "react-bootstrap";

const AddSubTeam = () => {
  const [values, setValues] = useState({
    ageRange: [10, 18],
  });

  const [formData, setFormData] = useState({
    teamName: "",
    mainTeam: "",
    publicDisplayName: "",
    assignRole: "",
    selectStaff: "",
  });

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validation = false; // Placeholder for actual validation state

  return (
    <div className="mb-9">
      <h2 className="mb-4">Add New Sub Team</h2> {/* Updated title */}
      <Row>
        <Col lg={8} xxl={7}> {/* Consistent column sizing with AddTeam */}
          <div className="bg-white p-5 rounded-3">
            <Row className="g-3 mb-4"> {/* Use g-3 for gutter spacing between form controls */}
              <Col sm={6}>
                <Form.Group>
                  <Form.Label className="fw-normal">Team Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="teamName"
                    placeholder="Team Name"
                    value={formData.teamName}
                    onChange={onChange}
                  />
                </Form.Group>
              </Col>
              <Col sm={6}>
                <Form.Group>
                  <Form.Label className="fw-normal">Select Main Team</Form.Label>
                  <Form.Select
                    name="mainTeam"
                    value={formData.mainTeam}
                    onChange={onChange}
                  >
                    <option value="">Select Main Team</option>
                    <option value="teamA">Team A</option>
                    <option value="teamB">Team B</option>
                    {/* Add more options as needed */}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-4">
              <Form.Label className="d-block fw-normal">Age Range</Form.Label>
              <p className="text-muted fs-9 mb-2">
                This age range lock due to set of main team age range. Do you need add custom range?
                <a href="#!" className="ms-1 text-decoration-underline">
                  click here
                </a>
              </p>
              <PhoenixReactRange
                values={values["ageRange"]}
                variant="primary-lighter"
                min={0}
                max={20}
                trackHeight={'2px'}
                onChange={(val) => setValues({ ...values, ageRange: val })}
                classNames={'phoenix-react-range-slim mb-4'}
                tooltips={false}
                className="mt-3"
              />
              <div className="d-flex justify-content-between mt-2">
                <span className="text-800">{values.ageRange[0]}</span>
                <span className="text-800">{values.ageRange[1]}</span>
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-normal">Public Display Name</Form.Label>
              <Form.Control
                type="text"
                name="publicDisplayName"
                placeholder="Public Display Name"
                value={formData.publicDisplayName}
                onChange={onChange}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Row className="g-3 align-items-end"> {/* align-items-end to align add button */}
                <Col sm={6}>
                  <Form.Label className="fw-normal">Assign Roll</Form.Label>
                  <Form.Select
                    name="assignRole"
                    value={formData.assignRole}
                    onChange={onChange}
                  >
                    <option value="">Assign Role</option>
                    <option value="coach">Coach</option>
                    <option value="manager">Manager</option>
                    {/* Add more options */}
                  </Form.Select>
                </Col>
                <Col sm={5}>
                  <Form.Label className="fw-normal">Select Staff</Form.Label>
                  <Form.Select
                    name="selectStaff"
                    value={formData.selectStaff}
                    onChange={onChange}
                  >
                    <option value="">Select Staff</option>
                    <option value="staff1">Staff 1</option>
                    <option value="staff2">Staff 2</option>
                    {/* Add more options */}
                  </Form.Select>
                </Col>
                <Col sm={1}>
                  <Button variant="primary" className="btn-icon">
                    <i className="fas fa-plus"></i>
                  </Button>
                </Col>
              </Row>
            </Form.Group>

            <Form.Group className="mb-5"> {/* Increased mb for space before Team Members */}
              <Form.Label className="fw-bold">Team Members</Form.Label>
              <div
                className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5"
                style={{ minHeight: '150px', cursor: 'pointer' }} // Basic styling to resemble the image
              >
                <i className="fas fa-plus fs-1 text-primary mb-2"></i>
                <span className="text-primary fw-bold text-uppercase">Add Team Member</span>
              </div>
            </Form.Group>


            <div className="d-flex justify-content-end mt-5">
              <Button variant="outline-primary" className="me-2 px-4 py-2">
                Save Draft
              </Button>
              <Button variant="primary" className="px-4 py-2">
                Add Team
              </Button>
            </div>
          </div>
        </Col>
        <Col lg={4} xxl={5}> {/* Consistent column sizing with AddTeam */}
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

export default AddSubTeam;