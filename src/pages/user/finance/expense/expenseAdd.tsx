import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col, FormCheck, Table } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import GenericFormLoader from "components/base/GenericFormLoader";


interface FormData {
    vendorName: string;
    invoiceNo: string;
    paidDate: string;
    amount: string;
    account: string;
    category: string;
    image: File | null;
    previewImage: string | null;
    description: string
}

const ExpenseAdd = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state;
    const viewOnly = location.state?.viewOnly;
    const _id = location.state?._id;
    const [validated, setValidated] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        vendorName: "",
        invoiceNo: "",
        paidDate: "",
        amount: "",
        account: "",
        category: "",
        image: null as File | null,
        previewImage: editData?.imageUrl || null,
        description: ""
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (editData) {
            setFormData(editData);
        }
    }, [editData]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        setLoading(true)
        event.preventDefault();
        const form = event.currentTarget;

        if (form.checkValidity() === false) {
            event.stopPropagation();
        } else {
            try {
                if (editData) {
                    await updateExpense(formData)
                } else {
                    await createExpense(formData)
                }
            } catch (error: any) {
                toast.error(`Error: ${error.message || 'Something went wrong'}`);
            }
        }

        setValidated(true);
        setLoading(false)
    };

    const createExpense = async (data: any) => {
        try {
            const result = await apiCall('/api/club/expense', {
                method: 'POST',
                body: data
            });
            if (!result.data.message) {
                navigate('/finance/expense-list');
            }
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const updateExpense = async (data: any) => {
        try {
            const result = await apiCall(`/api/club/expense/${_id}`, {
                method: 'PUT',
                body: data
            });
            if (!result.data.message) {
                navigate('/finance/expense-list');
            }
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const onChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const renderError = (field: string) => (
        errors[field] && (
            <div className="text-danger mt-1" style={{ fontSize: 13 }}>
                {errors[field]}
            </div>
        )
    );

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            const file = e.target.files[0];
            setFormData((prev) => ({
                ...prev,
                [`image`]: file,
                [`previewImage`]: URL.createObjectURL(file)
            }));

            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[`image`];
                return newErrors;
            });
        }
    };

    const handleRemoveImage = () => {
        setFormData(prev => ({
            ...prev,
            image: null,
            previewImage: null
        }));
        const el = document.getElementById('sponsor-image') as HTMLInputElement | null;
        if (el) el.value = '';

        setErrors(prev => ({
            ...prev,
            [`image`]: `Image is required`
        }));
    };

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Expense</h2>
            {loading && <GenericFormLoader />}
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="g-3 mb-4">
                                <Col sm={4}>
                                    <Form.Group controlId="vendorName">
                                        <Form.Control
                                            type="text"
                                            name="vendorName"
                                            placeholder="Vendor Name"
                                            value={formData.vendorName}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Vendor Name.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="invoiceNo">
                                        <Form.Control
                                            type="text"
                                            name="invoiceNo"
                                            placeholder="Expense No"
                                            value={formData.invoiceNo}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Expense No.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="paidDate">
                                        <Form.Control
                                            type="date"
                                            name="paidDate"
                                            value={formData.paidDate}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Select Date.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="amount">
                                        <Form.Control
                                            type="number"
                                            name="amount"
                                            placeholder="Amount"
                                            value={formData.amount}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Amount.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="account">
                                        <Form.Select
                                            name="account"
                                            value={formData.account}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Acount</option>
                                            <option value="paid">Paid</option>
                                            <option value="unpaid">Unpaid</option>
                                            <option value="partiallypaid">Partially Paid</option>
                                            <option value="draft">Draft</option>

                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select status.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="category">
                                        <Form.Select
                                            name="category"
                                            value={formData.category}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Category</option>
                                            <option value="paid">Paid</option>
                                            <option value="unpaid">Unpaid</option>
                                            <option value="partiallypaid">Partially Paid</option>
                                            <option value="draft">Draft</option>

                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select status.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="mb-4">
                                <Col md={12}>
                                    <label className="form-label">Upload Your Receipt(s)</label>
                                    <div
                                        className={`d-flex align-items-center justify-content-center border rounded p-3 position-relative flex-column ${errors.image ? 'border-danger' : 'border-secondary'
                                            }`}
                                        style={{
                                            height: 180,
                                            overflow: 'hidden',
                                            backgroundColor: '#fafafa',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() => document.getElementById('sponsor-image')?.click()}
                                    >
                                        {!formData.previewImage && (
                                            <div className="text-center">
                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                                    <path
                                                        d="M20 28V12M20 12L13 19M20 12L27 19"
                                                        stroke="#8A8A8A"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                                <p className="mt-2 text-muted">
                                                    Drop file here or <span className="text-primary fw-semibold">Upload</span> your logo
                                                </p>
                                            </div>
                                        )}

                                        <input
                                            type="file"
                                            id="sponsor-image"
                                            style={{ display: 'none' }}
                                            onChange={handleFileChange}
                                            accept="image/*"
                                            required={!editData && !formData.previewImage}
                                        />

                                        {formData.previewImage && (
                                            <div className="position-relative w-100 h-100">
                                                <img
                                                    src={formData.previewImage}
                                                    alt="Sponsor Logo"
                                                    className="w-100 h-100"
                                                    style={{ objectFit: 'contain' }}
                                                />
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRemoveImage();
                                                    }}
                                                    className="position-absolute"
                                                    style={{ top: 8, right: 8, padding: '0 6px', fontSize: 14 }}
                                                    title="Remove"
                                                >
                                                    ×
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    {renderError('image')}
                                </Col>
                            </Row>

                            <Row className="">
                                <Col sm={12}>
                                    <Form.Group controlId="description">
                                        <Form.Control
                                            as="textarea"
                                            rows={4}  // Adjust the number of rows for height
                                            name="description"
                                            placeholder="Description"
                                            value={formData.description}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Description.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={() => navigate('/finance/expense-list')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={viewOnly}>
                                    {editData ? "Update Expense" : "Add Expense"}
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

export default ExpenseAdd;
