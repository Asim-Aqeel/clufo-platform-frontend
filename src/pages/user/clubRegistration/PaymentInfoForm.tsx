import { useWizardFormContext } from 'providers/WizardFormProvider';
import { Col, Form, Row, Card } from 'react-bootstrap';
import WizardFormFooter from 'components/wizard/WizardFormFooter';
import { apiCall } from 'helpers/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import png3 from '../../../assets/img/club/3.png';
import png4 from '../../../assets/img/club/4.png';
import png5 from '../../../assets/img/club/5.png';
import png6 from '../../../assets/img/club/6.png';
import png7 from '../../../assets/img/club/7.png';
import png8 from '../../../assets/img/club/8.png';
import png9 from '../../../assets/img/club/9.png';
import png10 from '../../../assets/img/club/10.png';
import png11 from '../../../assets/img/club/11.png';
import png12 from '../../../assets/img/club/12.png';

const PaymentInfoForm = ({ form }: { form: any }) => {
    const navigate = useNavigate();

    interface WizardFormData {
        paymentEmail: string;
    }

    const methods = useWizardFormContext<WizardFormData>();
    const { formData, onChange, formRefs, selectedStep, validation } = methods;

const handleSubmit = async () => {
    try {
        const result = await apiCall('/api/club/signup', {
            method: 'POST',
            body: formData,
        });
        if(!result.data.error){
            toast.success('Successfully Submitted');
            navigate('/');
        }else{
            toast.error(result.data.error);
        }
    } catch (error: any) {
        console.log('Error submitting:', error);
        toast.error(error?.message || 'An error occurred during submission');
    }
};
    const MethodOptions = [
        { label: 'VISA', value: 'visa', img: png4 },
        { label: 'PAYPAL', value: 'paypal', img: png5 },
        { label: 'MASTERCARD', value: 'mastercard', img: png6 },
        { label: 'MAESTRO', value: 'maestro', img: png7 },
        { label: 'DIRECT DEBIT', value: 'direct_debit', img: png8 },
        { label: 'UNIONPAY', value: 'unionpay', img: png9 },
        { label: 'ALIPAY', value: 'alipay', img: png10 },
    ];
    const WalletOptions = [
        { label: 'GOOGLEPAY', value: 'googlepay', img: png11 },
        { label: 'APPLEPAY', value: 'applepay', img: png12 },
    ];

    return (
        <div className="d-flex flex-column flex-lg-row gap-2" style={{ minHeight: '75vh' }}>
            {/* Left Panel */}
            <div className="flex-fill p-3 d-flex flex-column justify-content-between bg-white rounded shadow-sm">
                <div>
                    <h3 className="mb-4 ">Payment Platform</h3>
                    <div className="mb-5">
                        <h5 className="mb-3">Payment Email</h5>
                        <Row className="g-3 mb-3">
                            <Col sm={6}>
                                <Form.Group className="mb-2">
                                    {/* <Form.Label>Address Line 1</Form.Label> */}
                                    <Form.Control
                                        type="text"
                                        name="paymentEmail"
                                        placeholder="Email"
                                        value={formData.paymentEmail}
                                        onChange={onChange}
                                        required={validation}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        This field is required.
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        {/* <Row className="g-3">
                            {MethodOptions.map(({ label, value, img }) => (
                                <Col xs={6} md={4} lg={3} key={value}>
                                    <Form.Group>
                                        <Form.Label style={{ position: 'relative', width: '100%' }}>
                                            <Form.Control
                                                type="radio"
                                                name="paymentPlatform"
                                                value={value}
                                                checked={formData.paymentPlatform === value}
                                                onChange={onChange}
                                                style={{ display: 'none' }}
                                            />
                                            <div
                                                className="payment-box"
                                                style={{
                                                    width: '100%',
                                                    height: '65px',
                                                    borderRadius: '7px',
                                                    border: formData.paymentPlatform === value
                                                        ? '2px solid #7641D8' : '1px solid #ccc',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease',
                                                }}>
                                                <img src={img} alt={label}
                                                    style={{ maxHeight: '40px', maxWidth: '100%', objectFit: 'contain', }}
                                                />
                                            </div>
                                        </Form.Label>
                                    </Form.Group>
                                </Col>
                            ))}
                        </Row> */}
                    </div>
                    {/* <div>
                        <h5 className="mb-3">Wallets</h5>
                        <Row className="g-3">
                            {WalletOptions.map(({ label, value, img }) => (
                                <Col xs={6} md={4} lg={3} key={value}>
                                    <Form.Group>
                                        <Form.Label style={{ position: 'relative', width: '100%' }}>
                                            <Form.Control
                                                type="radio"
                                                name="paymentPlatform"
                                                value={value}
                                                checked={formData.paymentPlatform === value}
                                                onChange={onChange}
                                                style={{ display: 'none' }}
                                            />
                                            <div
                                                className="payment-box"
                                                style={{
                                                    width: '100%',
                                                    height: '65px',
                                                    borderRadius: '7px',
                                                    border: formData.paymentPlatform === value
                                                        ? '2px solid #7641D8' : '1px solid #ccc',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s ease',
                                                }}>
                                                <img src={img} alt={label}
                                                    style={{ maxHeight: '40px', maxWidth: '100%', objectFit: 'contain', }}
                                                />
                                            </div>
                                        </Form.Label>
                                    </Form.Group>
                                </Col>
                            ))}
                        </Row>
                    </div> */}

                    <style> {`.payment-box:hover {
                        border-color: #7641D8 !important;
                        transform: scale(1.03);
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);}`}
                    </style>
                </div>

                <Card.Footer className="border-top-0 bg-transparent p-0 mt-4">
                    <WizardFormFooter nextBtnLabel="Submit" handleSubmit={handleSubmit} />
                </Card.Footer>
            </div>

            {/* Right Panel */}
            <div className="flex-fill flex-lg-shrink-0 bg-white rounded p-4 d-flex flex-column justify-content-between align-items-center">
                <div className="text-center mb-4"
                    style={{ fontFamily: 'Inter, sans-serif', maxWidth: '500px', width: '100%', }} >
                    <h1 className="fs-4 fw-medium">Payment Guidance</h1>
                    <p className="fs-8 fw-medium mt-2 lh-base">
                        Please select your preferred payment method and submit the request. Our team will send you a secure payment link within 24 hours for completing your transaction.
                    </p>
                </div>
                <img src={png3} alt="Info" className="img-fluid" style={{ maxHeight: '220px', objectFit: 'contain' }}/>
            </div>
        </div>
    );
};

export default PaymentInfoForm;