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
    }

    const methods = useWizardFormContext<WizardFormData>();
    const { formData } = methods;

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
            <div className="flex-fill p-4 d-flex flex-column justify-content-between bg-white rounded shadow-sm">
                <div>
                    <h3 className="mb-4 fw-bold text-dark">Payment Platform</h3>

                    <div className="mb-5">
                    <Row className="justify-content-center">
                        <Col lg={10}>
                        <div className="p-4 text-center">
                            <p className="fs-5 fw-semibold text-dark mb-3">
                            Thank you for your registration request!
                            </p>
                            <p className="text-muted mb-2">
                            We will review your club information and send you a payment link.
                            </p>
                            <p className="text-muted mb-2">
                            Once your payment is successfully completed, you’ll be able to start using our services.
                            </p>
                            <p className="text-primary fw-semibold mt-3 mb-0">
                            We look forward to seeing you on the CluFo platform!
                            </p>
                        </div>
                        </Col>
                    </Row>
                    </div>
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