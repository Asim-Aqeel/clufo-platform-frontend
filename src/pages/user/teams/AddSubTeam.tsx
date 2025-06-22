import Button from "components/base/Button";
import PhoenixReactRange from "components/forms/PhoenixReactRange";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle } from '@iconscout/react-unicons'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLightbulb
} from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useNavigate } from "react-router-dom";

const AddSubTeam = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    ageRange: [10, 18],
  });

  const [formData, setFormData] = useState({
    teamName: "",
    teamId: "",
    publicDisplayName: "",
    assignRole: "",
    selectStaff: "",
  });

  const [validated, setValidated] = useState(false);
  const [mainTeams, setMainTeams] = useState([]);

  useEffect(() => {
    fetchTeams()
  }, [])

    const fetchTeams = useCallback(async () => {
        const result = await apiCall(`/api/club/team`, {
            method: 'GET',
        });
        console.log(result)
        setMainTeams(result.data)
    }, []);

  const onChange = (e:any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (event:any) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.stopPropagation();
    } else {
      try {
        const result = await apiCall('/api/club/sub-team', {
          method: 'POST',
          body: { ...formData, ...values },
          // token: yourAuthToken, // optional
        });
        console.log("Submitted data:", { ...formData, ...values });
        console.log('Success:', result);
        navigate('/apps/teams/list')
      } catch (error: any) {
        console.log('Error submitting:', error);
        alert(error.message || 'Submission failed');
      }
    }

    setValidated(true);
  };

  return (
    <div className="mb-9">
      <h2 className="mb-4">Add New Sub Team</h2>
      <Row>
        <Col lg={8} xxl={9}>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <div className="bg-white p-5 rounded-3">
              <Row className="g-3 mb-4">
                <Col sm={6}>
                  <Form.Group controlId="teamName">
                    {/* <Form.Label className="fw-normal">Team Name</Form.Label> */}
                    <Form.Control
                      type="text"
                      name="teamName"
                      placeholder="Team Name"
                      value={formData.teamName}
                      onChange={onChange}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      Team Name is required.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group controlId="mainTeam">
                    {/* <Form.Label className="fw-normal">Select Main Team</Form.Label> */}
                    <Form.Select
                    name="teamId"
                    value={formData.teamId}
                    onChange={onChange}
                    required
                    >
                    <option value="">Select Main Team</option>
                    {mainTeams.map((team: any) => (
                      <option key={team._id} value={team._id}>
                        {team.data.teamName}
                      </option>
                    ))}
                  </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      Please select a main team.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label className="d-block fw-normal">Age Range</Form.Label>
                <p className="text-muted fs-9 mb-2">
                  This age range is locked due to the main team's settings.
                  <a href="#!" className="ms-1 text-decoration-underline">click here</a>
                </p>
                <PhoenixReactRange
                  values={values["ageRange"]}
                  variant="primary-lighter"
                  min={0}
                  max={20}
                  trackHeight={'2px'}
                  onChange={(val) => setValues({ ...values, ageRange: val })}
                  classNames={'phoenix-react-range-slim mb-4'}
                  // tooltips={false}
                  // className="mt-3"
                  disabled={true}
                />
                <div className="d-flex justify-content-between mt-2">
                  <span className="text-800">{values.ageRange[0]}</span>
                  <span className="text-800">{values.ageRange[1]}</span>
                </div>
              </Form.Group>

              <Form.Group className="mb-4" controlId="publicDisplayName">
                {/* <Form.Label className="fw-normal">Public Display Name</Form.Label> */}
                <Form.Control
                  type="text"
                  name="publicDisplayName"
                  placeholder="Public Display Name"
                  value={formData.publicDisplayName}
                  onChange={onChange}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Public Display Name is required.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4">
                <Row className="g-3 align-items-end">
                  <Col sm={6}>
                    <Form.Group controlId="assignRole">
                      {/* <Form.Label className="fw-normal">Assign Role</Form.Label> */}
                      <Form.Select
                        name="assignRole"
                        value={formData.assignRole}
                        onChange={onChange}
                        required
                      >
                        <option value="">Assign Role</option>
                        <option value="coach">Coach</option>
                        <option value="manager">Manager</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        Please assign a role.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col sm={5}>
                    <Form.Group controlId="selectStaff">
                      {/* <Form.Label className="fw-normal">Select Staff</Form.Label> */}
                      <Form.Select
                        name="selectStaff"
                        value={formData.selectStaff}
                        onChange={onChange}
                        required
                      >
                        <option value="">Select Staff</option>
                        <option value="staff1">Staff 1</option>
                        <option value="staff2">Staff 2</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        Please select a staff member.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col sm={1} className="d-flex justify-content-center">
                    <Button variant="outline-primary" className="btn-icon">
                      <UilPlusCircle />
                    </Button>
                  </Col>
                </Row>
              </Form.Group>

              <Form.Group className="mb-5">
                {/* <Form.Label className="fw-bold">Team Members</Form.Label> */}
                <div
                  className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5  "
                  style={{ minHeight: '200px', width: "150px", background: "#E4EAF0", color: "#B2C3D3", cursor: 'pointer' }}
                >
                  <UilPlusCircle size={50} />
                  <span className="fw-bold text-uppercase text-center">Add Team Member</span>
                </div>
              </Form.Group>

              <div className="d-flex justify-content-end mt-5">
                <Button variant="outline-primary" className="me-2 px-4 py-2">
                  Save Draft
                </Button>
                <Button type="submit" variant="primary" className="px-4 py-2">
                  Add Team
                </Button>
              </div>
            </div>
          </Form>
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

export default AddSubTeam;
