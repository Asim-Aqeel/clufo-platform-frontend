import { useWizardFormContext } from 'providers/WizardFormProvider';
import { Col, Form, Row } from 'react-bootstrap';
import { Card } from 'react-bootstrap';
import WizardFormFooter from 'components/wizard/WizardFormFooter';
import classNames from 'classnames';
import png1 from '../../../assets/img/club/1.png'

const ClubDetailsForm = ({ form }: { form: any }) => {

    interface WizardFormData {
        name: string;
        username: string;
        email: string;
        password: string;
        addressLine1: string;
        addressLine2: string;
        city: string;
        zipCode: string;
        country: string;
        otpVerified: boolean
    }


    const methods = useWizardFormContext<WizardFormData>();
    const { formData, onChange, validation } = methods;

    const onChangeEmail = (e: any) => {
    const updated = {
        ...formData,
        email: e.target.value,
        otpVerified: false
    };
    methods.setFormData(updated);
    };
    return (
        <div style={{ height: '75vh' }} className="d-flex flex-row">
            {/* 70% Width Section */}
            <div className="d-flex flex-column justify-content-between w-70 h-100">
                <div>
                    <h4>Please Enter Following Informations</h4>
                    <Row className="g-3 mb-3">
                        <Col sm={6}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label className="text-body">Name</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Club Name"
                                    value={formData.name || ''}
                                    onChange={onChange}
                                    required={validation}
                                />
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label className="text-body">Name</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="username"
                                    placeholder="User Name"
                                    value={formData.username || ''}
                                    onChange={onChange}
                                    required={validation}
                                />
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <br />
                    <h4>Login Details</h4>
                    <Row className="g-3 mb-3">
                        <Col sm={6}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label>Address Line 1</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email || ''}
                                    onChange={onChangeEmail}
                                    required={validation}
                                />
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="mb-2 mb-sm-0">
                                {/* <Form.Label className="text-body">Address Line 2</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password || ''}
                                    onChange={onChange}
                                    required={validation}
                                />{' '}
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <h4>Club Address</h4>
                    <Row className="g-3 mb-3">
                        <Col sm={6}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label>Address Line 1</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="addressLine1"
                                    placeholder="Address Line 1"
                                    value={formData.addressLine1 || ''}
                                    onChange={onChange}
                                    required={validation}
                                />
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={6}>
                            <Form.Group className="mb-2 mb-sm-0">
                                {/* <Form.Label className="text-body">Address Line 2</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="addressLine2"
                                    placeholder="Address Line 2"
                                    value={formData.addressLine2 || ''}
                                    onChange={onChange}
                                    required={validation}
                                />{' '}
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col sm={4}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label className="text-body">City</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="city"
                                    placeholder="City"
                                    value={formData.city || ''}
                                    onChange={onChange}
                                    required={validation}
                                />{' '}
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col sm={4}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label className="text-body">Zip code</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="zipCode"
                                    placeholder="Zip code"
                                    value={formData.zipCode || ''}
                                    onChange={onChange}
                                    required={validation}
                                />{' '}
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col lg={4}>
                            <Form.Group>
                                {/* <Form.Label>Country</Form.Label> */}
                                <Form.Select
                                    name="country"
                                    value={formData.country}
                                    onChange={onChange}
                                    required={validation}
                                >
                                    <option value="">Select your country ...</option>
                                    <option value="Afghanistan">Switzerland</option>
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                </div>
                <Card.Footer className="border-top-0">
                    <WizardFormFooter
                        className={classNames({ 'd-none': !form.getCanNextPage })}
                    />
                </Card.Footer>

            </div>
            {/* 30% Width Section */}
            <div className="d-flex flex-column align-items-center justify-content-around flex-grow-1.3 h-100% bg-white rounded-top-lg w-30 h-100">
                <div className='' style={{ width: '50%', fontFamily: 'Inter, sans-serif' }}>
                    <h1 className='fs-3 fw-medium '>Club Informations</h1>
                    <h3 className='fs-6 fw-medium mt-2 lh-base'>Update your basic club information here</h3>
                </div>
                <img src={png1} alt="img"   style={{ maxWidth: '100%', maxHeight: '40%', width: 'auto', height: 'auto', objectFit: 'contain'}}/>
            </div>
        </div>
    );
};

export default ClubDetailsForm;
