import { useWizardFormContext } from 'providers/WizardFormProvider';
import { Col, Form, Row } from 'react-bootstrap';
import { Card } from 'react-bootstrap';
import WizardFormFooter from 'components/wizard/WizardFormFooter';
import classNames from 'classnames';
import png2 from '../../../assets/img/club/2.png'

const PlatformSettingsForm = ({ form }: { form: any }) => {

    interface WizardFormData {
        language: string;
        font: string;
        mainColor: string;
        secondaryColor: string;
        fontColour: string;
        linkColour: string;
    }


    const methods = useWizardFormContext<WizardFormData>();
    const { formData, onChange, validation } = methods;

    return (
        <div style={{ height: '75vh' }} className="d-flex flex-row">
            {/* 70% Width Section */}
            <div className="d-flex flex-column justify-content-between w-70 h-100">
                <div>
                    <h4>Edit Clufo platform settings</h4>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <Form.Group>
                                {/* <Form.Label>Country</Form.Label> */}
                                <Form.Select
                                    name="language"
                                    value={formData.language}
                                    onChange={onChange}
                                    required={validation}
                                >
                                    <option value="">Select Language ...</option>
                                    <option value="Afghanistan">English</option>
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <Form.Group>
                                {/* <Form.Label>Country</Form.Label> */}
                                <Form.Select
                                    name="font"
                                    value={formData.font}
                                    onChange={onChange}
                                    required={validation}
                                >
                                    <option value="">Select Font ...</option>
                                    <option value="Afghanistan">Inter</option>
                                    <option value="Albania">Calibri</option>
                                    <option value="Algeria">Arial</option>
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">
                                    This field is required.
                                </Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '160px' }}>
                                <div className="fw-semibold">Main Colour</div>
                                <div
                                    style={{
                                        width: 163,
                                        height: 52,
                                        borderRadius: 7,
                                        borderWidth: 1,
                                        borderStyle: 'solid',
                                        borderColor: '#ccc',
                                        backgroundColor: formData.mainColor || '#7641D8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff', // Adjust color for contrast
                                        fontWeight: 'bold',
                                    }}
                                >
                                    736D6D
                                </div>
                            </div>


                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '117px' }}>
                                <div className="fw-semibold">Secondary Colour</div>
                                <div
                                    style={{
                                        width: 163,
                                        height: 52,
                                        borderRadius: 7,
                                        borderWidth: 1,
                                        borderStyle: 'solid',
                                        borderColor: '#ccc',
                                        backgroundColor: formData.secondaryColor || '#212023',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff', // Adjust color for contrast
                                        fontWeight: 'bold',
                                    }}
                                >
                                    212023
                                </div>
                            </div>


                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '160px' }}>
                                <div className="fw-semibold">Font Colour</div>
                                <div
                                    style={{
                                        width: 163,
                                        height: 52,
                                        borderRadius: 7,
                                        borderWidth: 1,
                                        borderStyle: 'solid',
                                        borderColor: '#ccc',
                                        backgroundColor: formData.fontColour || '#212023',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff', // Adjust color for contrast
                                        fontWeight: 'bold',
                                    }}
                                >
                                    212023
                                </div>
                            </div>


                        </Col>
                    </Row>
                    <Row className="g-3 mb-3">
                        <Col lg={4}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '160px' }}>
                                <div className="fw-semibold">Link Colour</div>
                                <div
                                    style={{
                                        width: 163,
                                        height: 52,
                                        borderRadius: 7,
                                        borderWidth: 1,
                                        borderStyle: 'solid',
                                        borderColor: '#ccc',
                                        backgroundColor: formData.linkColour || '#7641D8',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff', // Adjust color for contrast
                                        fontWeight: 'bold',
                                    }}
                                >
                                    7641D8
                                </div>
                            </div>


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
                    <h1 className='fs-3 fw-medium '>Update Platform</h1>
                    <h3 className='fs-6 fw-medium mt-2 lh-base'>Update your basic platform settings here</h3>
                </div>
                <img src={png2} alt="img" style={{ maxWidth: '100%', maxHeight: '40%', width: 'auto', height: 'auto', objectFit: 'contain' }} />
            </div>
        </div >
    );
};

export default PlatformSettingsForm;
