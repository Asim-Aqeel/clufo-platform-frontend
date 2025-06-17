import { useWizardFormContext } from 'providers/WizardFormProvider';
import { Col, Form, Row } from 'react-bootstrap';
import { Card } from 'react-bootstrap';
import WizardFormFooter from 'components/wizard/WizardFormFooter';
import png3 from '../../../assets/img/club/3.png'
import png4 from '../../../assets/img/club/4.png'
import png5 from '../../../assets/img/club/5.png'
import png6 from '../../../assets/img/club/6.png'
import { apiCall } from 'helpers/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const PaymentInfoForm = ({ form }: { form: any }) => {
    const navigate = useNavigate();
    
    interface WizardFormData {
        stripPaymentId: string;
        billingName: string;
        paymentPlatform: 'stripe' | 'paypal' | 'payoneer';
    }


    const methods = useWizardFormContext<WizardFormData>();
    const { formData, onChange, validation, formRefs,selectedStep  } = methods;

    const handleSubmit = async () => {
        const form = formRefs.current[selectedStep - 1];
        if (!form?.checkValidity()) {
            form?.classList.add('was-validated');
            return; 
        } 
        try {
            await apiCall('/api/club/signup', {
                method: 'POST',
                body: formData,
                // token: yourAuthToken, // optional
            });
            toast.success("Successfully Submitted");
            navigate('/')

        } catch (error: any) {
            console.log('Error submitting:', error);
            toast.error(error?.message || 'An error occurred during submission');
        }
    };

    return (
        <div style={{ height: '75vh' }} className="d-flex flex-row">
            {/* 70% Width Section */}
            <div className="d-flex flex-column justify-content-between w-70 h-100">
                <div>
                    <h4>Payment Platform</h4>
                    <br />
                    <Row className="g-3 mb-3">
                        <Col sm={2}>
                            <Form.Group className="mb-2">
                                <Form.Label style={{ position: 'relative' }}>
                                    <Form.Control
                                        type="radio"
                                        name="paymentPlatform"
                                        value="stripe"
                                        checked={formData.paymentPlatform === 'stripe'}
                                        onChange={onChange}
                                        style={{ display: 'none' }}
                                    />
                                    <div
                                        style={{
                                            width: '140px',
                                            height: '65px',
                                            borderRadius: '7px',
                                            border:
                                                formData.paymentPlatform === 'stripe'
                                                    ? '2px solid #7641D8'
                                                    : '1px solid #ccc',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            transition: 'border-color 0.2s',
                                        }}
                                    >
                                        <img src={png6} alt="Stripe" style={{ maxHeight: '40px', maxWidth: '100%' }} />
                                    </div>
                                </Form.Label>
                            </Form.Group>
                        </Col>

                        <Col sm={2}>
                            <Form.Group className="mb-2">
                                <Form.Label style={{ position: 'relative' }}>
                                    <Form.Control
                                        type="radio"
                                        name="paymentPlatform"
                                        value="paypal"
                                        checked={formData.paymentPlatform === 'paypal'}
                                        onChange={onChange}
                                        style={{ display: 'none' }}
                                    />
                                    <div
                                        style={{
                                            width: '140px',
                                            height: '65px',
                                            borderRadius: '7px',
                                            border:
                                                formData.paymentPlatform === 'paypal'
                                                    ? '2px solid #7641D8'
                                                    : '1px solid #ccc',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            transition: 'border-color 0.2s',
                                        }}
                                    >
                                        <img src={png5} alt="PayPal" style={{ maxHeight: '40px', maxWidth: '100%' }} />
                                    </div>
                                </Form.Label>
                            </Form.Group>
                        </Col>

                        <Col sm={2}>
                            <Form.Group className="mb-2">
                                <Form.Label style={{ position: 'relative' }}>
                                    <Form.Control
                                        type="radio"
                                        name="paymentPlatform"
                                        value="payoneer"
                                        checked={formData.paymentPlatform === 'payoneer'}
                                        onChange={onChange}
                                        style={{ display: 'none' }}
                                    />
                                    <div
                                        style={{
                                            width: '140px',
                                            height: '65px',
                                            borderRadius: '7px',
                                            border:
                                                formData.paymentPlatform === 'payoneer'
                                                    ? '2px solid #7641D8'
                                                    : '1px solid #ccc',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            transition: 'border-color 0.2s',
                                        }}
                                    >
                                        <img src={png4} alt="Payoneer" style={{ maxHeight: '40px', maxWidth: '100%' }} />
                                    </div>
                                </Form.Label>
                            </Form.Group>
                        </Col>
                    </Row>


                    <Row className="g-3 mb-3">
                        <Col sm={6}>
                            <Form.Group className="mb-2">
                                {/* <Form.Label className="text-body">Name</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="stripPaymentId"
                                    placeholder="Strip Payment ID"
                                    value={formData.stripPaymentId || ''}
                                    onChange={onChange}
                                    required={validation}
                                />
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col sm={6}>
                            <Form.Group className="mb-2 mb-sm-0">
                                {/* <Form.Label className="text-body">Address Line 2</Form.Label> */}
                                <Form.Control
                                    type="text"
                                    name="billingName"
                                    placeholder="Billing Name"
                                    value={formData.billingName || ''}
                                    onChange={onChange}
                                    required={validation}
                                />{' '}
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                </div>
                <Card.Footer className="border-top-0">
                    <WizardFormFooter
                        // className={classNames({ 'd-none': !form.getCanNextPage })}
                        // hidePrevBtn={false}
                        nextBtnLabel={"Submit"}
                        handleSubmit={handleSubmit}
                    />
                </Card.Footer>

            </div>
            {/* 30% Width Section */}
            <div className="d-flex flex-column align-items-center justify-content-around flex-grow-1.3 h-100% bg-white rounded-top-lg w-30 h-100">
                <div className='' style={{ width: '50%', fontFamily: 'Inter, sans-serif' }}>
                    <h1 className='fs-3 fw-medium '>Payment Informations</h1>
                    <h3 className='fs-6 fw-medium mt-2 lh-base'>Update your basic platform settings here</h3>
                </div>
                <img src={png3} alt="img" style={{ maxWidth: '100%', maxHeight: '40%', width: 'auto', height: 'auto', objectFit: 'contain' }} />
            </div>
        </div>
    );
};

export default PaymentInfoForm;
