import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useNavigate } from "react-router-dom";
import MemberSelectModal from "./MemberSelectModal";

interface Team {
  _id: string;
  data: {
    publicDisplayName: string;
  };
}

interface Member {
  _id: string;
  data: {
    firstName: string;
    lastName: string;
    [key: string]: any;
  };
}

interface FormData {
  teamName: string;
  teamId: string;
  publicDisplayName: string;
  assignRole: string;
  memberId: string;
}

const AddSubTeam = () => {
  const navigate = useNavigate();
  const [showMemberModal, setShowMemberModal] = useState<boolean>(false);
  const [selectedMembers, setSelectedMembers] = useState<Member[]>([]);
  const [validated, setValidated] = useState<boolean>(false);
  const [mainTeams, setMainTeams] = useState<Team[]>([]);
  const [staffMembers, setStaffMembers] = useState<Member[]>([]);
  const [lowerBirthday, setLowerBirthday] = useState("");
  const [upperBirthday, setUpperBirthday] = useState("");

  const [formData, setFormData] = useState<FormData>({
    teamName: "",
    teamId: "",
    publicDisplayName: "",
    assignRole: "",
    memberId: "",
  });

  useEffect(() => {
    fetchTeams();
    fetchMembers();
  }, []);

  const fetchTeams = useCallback(async () => {
    const result = await apiCall(`/api/club/team`, {
      method: 'GET',
    });
    setMainTeams(result.data);
  }, []);

  const fetchMembers = useCallback(async () => {
    const result = await apiCall(`/api/club/member?filters=memberType:staff`, {
      method: 'GET',
    });
    setStaffMembers(result.data);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
    } else {
      try {
        await apiCall('/api/club/sub-team', {
          method: 'POST',
          body: { ...formData, selectedMembers },
        });
        navigate('/apps/teams/list');
      } catch (error: any) {
        console.error('Error submitting:', error);
        alert(error.message || 'Submission failed');
      }
    }

    setValidated(true);
  };

  const handleAddTeamMember = () => {
    setShowMemberModal(true);
  };

  const handleMemberSelect = (members: Member[]) => {
    setSelectedMembers(members);
    setShowMemberModal(false);
  };

  const removeSelectedMember = (memberId: string) => {
    setSelectedMembers(prev => prev.filter(m => m._id !== memberId));
  };

  const handleTeamChange = (e: any) => {
    const value = e.target.value;
    const selectedTeam = mainTeams.find(team => team._id == value) as any
    console.log(selectedTeam)
    onChange(e);
    if(selectedTeam){
      // Example: calculate birthdate for age 10
      const birthdateHigher = getBirthdateFromAge(selectedTeam.data.ageRange[0]);
      const birthdateLower = getBirthdateFromAge(selectedTeam.data.ageRange[1]);
      setLowerBirthday(birthdateLower)
      setUpperBirthday(birthdateHigher)
    }
    setLowerBirthday("")
    setUpperBirthday("")
  };

  const getBirthdateFromAge = (age: any) => {
    const today = new Date();
    const birthdate = new Date(today.setFullYear(today.getFullYear() - age));
    return birthdate.toISOString().split("T")[0]; // format as YYYY-MM-DD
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
                    <Form.Control
                      type="text"
                      name="teamName"
                      placeholder="Team Name"
                      value={formData.teamName}
                      onChange={onChange as React.ChangeEventHandler<HTMLInputElement>}
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      Team Name is required.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group controlId="mainTeam">
                    <Form.Select
                      name="teamId"
                      value={formData.teamId}
                      onChange={handleTeamChange}
                      required
                    >
                      <option value="">Select Main Team</option>
                      {mainTeams.map((team) => (
                        <option key={team._id} value={team._id}>
                          {team.data.publicDisplayName}
                        </option>
                      ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      Please select a main team.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4" controlId="publicDisplayName">
                <Form.Control
                  type="text"
                  name="publicDisplayName"
                  placeholder="Public Display Name"
                  value={formData.publicDisplayName}
                  onChange={onChange as React.ChangeEventHandler<HTMLInputElement>}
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
                    <Form.Group controlId="memberId">
                      <Form.Select
                        name="memberId"
                        value={formData.memberId}
                        onChange={onChange}
                        required
                      >
                        <option value="">Select Staff</option>
                        {staffMembers.map((staff) => (
                          <option key={staff._id} value={staff._id}>
                            {staff.data.firstName}
                          </option>
                        ))}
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
                <div
                  className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5"
                  style={{ minHeight: '200px', width: "150px", background: "#E4EAF0", color: "#B2C3D3", cursor: 'pointer' }}
                  onClick={handleAddTeamMember}
                >
                  <UilPlusCircle size={50} />
                  <span className="fw-bold text-uppercase text-center">Add Team Member</span>
                </div>

                {selectedMembers.length > 0 && (
                  <div className="mt-4">
                    <h6 className="mb-3">Selected Team Members:</h6>
                    <div className="d-flex flex-wrap gap-2">
                      {selectedMembers.map(member => (
                        <div
                          key={member._id}
                          className="badge bg-primary d-flex align-items-center"
                          style={{ padding: '0.5rem 1rem' }}
                        >
                          <span className="me-2">
                            {member.data.firstName} {member.data.lastName}
                          </span>
                          <button
                            type="button"
                            className="btn-close btn-close-white"
                            aria-label="Close"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSelectedMember(member._id);
                            }}
                            style={{ fontSize: '0.5rem' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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

      <MemberSelectModal
        show={showMemberModal}
        onClose={() => setShowMemberModal(false)}
        onSelect={handleMemberSelect}
        teamId={formData.teamId}
        lowerBD= {lowerBirthday}
        upperBD= {upperBirthday}
      />
    </div>
  );
};

export default AddSubTeam;