import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


interface FormData {
    gateway: string;
    username?: string;
    password?: string;
    customerId?: string;
    terminalId?: string;
    isVerified?: boolean;
    status?: String;
}

const PaymentAdd = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state;
    const viewOnly = location.state?.viewOnly;
    const _id = location.state?._id;
    const [validated, setValidated] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        gateway: "",
        username: "",
        password: "",
        customerId: "",
        terminalId: "",
        isVerified: false,
    });
    const [isModified, setIsModified] = useState(false);

        useEffect(() => {
        if (editData) {
            setFormData(editData);
        }
    }, [editData]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;

        if (form.checkValidity() === false) {
            event.stopPropagation();
        } else {
            try {
                if (editData) {
                    await updatePaymentMethod()
                } else {
                    await createPaymentMethod()
                }
            } catch (error: any) {
                toast.error(`Error: ${error.message || 'Something went wrong'}`);
            }
        }

        setValidated(true);
    };

    const createPaymentMethod = async () => {
        try {
            await apiCall('/api/club/payment-method', {
                method: 'POST',
                body: { ...formData }
            });
            navigate('/settings/payment-list');
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const updatePaymentMethod = async () => {
        try {
            await apiCall(`/api/club/payment-method/${_id}`, {
                method: 'PUT',
                body: { ...formData }
            });
            navigate('/settings/payment-list');
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const handlePaymentGatewayChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        setFormData(prev => ({
            ...prev,
            gateway: value,
        }));
    };


    const onChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setIsModified(true); // mark form as modified
    };

    const renderGatewayFields = () => {
        if (!formData.gateway) return null;

        const selectedGateway = "wordline"; // This should be dynamic based on formData.gateway

        if (!selectedGateway) return null;

        switch (selectedGateway.toLowerCase()) {
            case 'wordline':
                return (
                    <>
                        <Row className="g-3 mb-4">
                            <Col sm={6}>
                                <Form.Group controlId="username">
                                    <Form.Label>Wordline Username</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="username"
                                        value={formData.username || ''}
                                        onChange={onChange}
                                        required
                                        disabled={viewOnly}

                                    />
                                    <Form.Control.Feedback type="invalid">
                                        Username is required.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col sm={6}>
                                <Form.Group controlId="password">
                                    <Form.Label>Wordline Password</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="password"
                                        value={formData.password || ''}
                                        onChange={onChange}
                                        required
                                        disabled={viewOnly}
                                    
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        Password is required.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row className="g-3 mb-4">
                            <Col sm={6}>
                                <Form.Group controlId="customerId">
                                    <Form.Label>Wordline Customer Id</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="customerId"
                                        value={formData.customerId || ''}
                                        onChange={onChange}
                                        required
                                        disabled={viewOnly}

                                    />
                                    <Form.Control.Feedback type="invalid">
                                        Customer Id is required.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col sm={6}>
                                <Form.Group controlId="terminalId">
                                    <Form.Label>Wordline Terminal Id</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="terminalId"
                                        value={formData.terminalId || ''}
                                        onChange={onChange}
                                        required
                                        disabled={viewOnly}

                                    />
                                    <Form.Control.Feedback type="invalid">
                                        Terminal Id is required.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                    </>
                );
            default:
                return null;
        }
    };


    const verifyCredentials = async () => {
        try {
            if (!formData.gateway || formData.username === "" || formData.password === "" || formData.customerId === "" || formData.terminalId === "") {
                toast.error("Please Fill data first.");
                return;
            }
            const response = await apiCall('/api/club/payment-method/verify-credentials', {
                method: 'POST',
                body: { ...formData }
            });

            if(response.data.message === "verified") {
                toast.success("Credentials Verified Successfully");
                formData.isVerified = true;
                setIsModified(false); // reset after verification
            }else{
                formData.isVerified = false;
                toast.error("Credentials Verification Failed");
            }
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Payment Method</h2>
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="mainTeam">
                                        <Form.Select
                                            name="gateway"
                                            value={formData.gateway}
                                            onChange={handlePaymentGatewayChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Payment Gateway</option>
                                            <option value="wordline">Wordline</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select a main team.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            {/* Render conditional fields */}
                            {renderGatewayFields()}

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="primary" className="px-4 py-2" 
                                onClick={verifyCredentials}
                                disabled={(!isModified && formData.isVerified) || viewOnly}>
                                    {formData.isVerified ? "Verify Credentials" : "Verified"}
                                </Button>
                            </div>

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={() => navigate('/settings/payment-list')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={viewOnly || !formData.isVerified || isModified}>
                                    {editData ? "Update Payment" : "Add Payment"}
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
        </div>
    );
};

export default PaymentAdd;
