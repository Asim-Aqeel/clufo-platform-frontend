import { faLightbulb } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "components/base/Button";
import PhoenixReactRange from "components/forms/PhoenixReactRange";
import { apiCall } from "helpers/api";
import { useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AddTeam = () => {
    const navigate = useNavigate();
    const [values, setValues] = useState({
        ageRange: [10, 18],
    });

    const [formData, setFormData] = useState({
        teamName: "",
        publicDisplayName: "",
    });

    const [validated, setValidated] = useState(false);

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
                const result = await apiCall('/api/club/team', {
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
            <h2 className="mb-4">Add New Team</h2>
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Form.Group className="mb-4" controlId="teamName">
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

                            <Form.Group className="mb-4">
                                <Form.Label className="">Age Range</Form.Label>
                                <p className="fs-9 mb-2">
                                    Set the age range you want to add this team
                                </p>
                                <PhoenixReactRange
                                    values={values.ageRange}
                                    variant="primary-lighter"
                                    min={0}
                                    max={20}
                                    trackHeight={'2px'}
                                    onChange={(val) => setValues({ ...values, ageRange: val })}
                                    classNames={'phoenix-react-range-slim mb-4'}
                                    // tooltips={false}
                                    // className="mt-3"
                                />
                                <div className="d-flex justify-content-between mt-2">
                                    <span className="text-800">{values.ageRange[0]}</span>
                                    <span className="text-800">{values.ageRange[1]}</span>
                                </div>
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="publicDisplayName">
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

export default AddTeam;
