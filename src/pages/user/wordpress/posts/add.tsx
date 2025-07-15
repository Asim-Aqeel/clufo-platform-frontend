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
    title: string;
    content: string;
    status: string;
    category: string;
}

const PostAdd = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state;
    const viewOnly = location.state?.viewOnly;
    const _id = location.state?._id;
    const [validated, setValidated] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        title: "",
        content: "",
        status: "",
        category: ""
    });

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

    const onChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Post</h2>
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="g-3 mb-4">
                                <Col sm={12}>
                                    <Form.Group controlId="title">
                                        <Form.Control
                                             type="text"
                                            name="title"
                                            placeholder="Title"
                                            value={formData.title}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Title.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="g-3 mb-4">
                                <Col sm={12}>
                                    <Form.Group controlId="content">
                                       <Form.Control
                                            as="textarea"
                                            rows={4}  // Adjust the number of rows for height
                                            name="content"
                                            placeholder="Content"
                                            value={formData.content}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Content.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="status">
                                        <Form.Select
                                            name="status"
                                            value={formData.status}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Status</option>
                                            <option value="publish">Publish</option>
                                            <option value="draft">Draft</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select status.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                <Col sm={6}>
                                    <Form.Group controlId="category">
                                        <Form.Select
                                            name="category"
                                            value={formData.category}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Category</option>
                                            <option value="News">News</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select category.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={() => navigate('/wordpress/posts/list')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={viewOnly}>
                                    {editData ? "Update Post" : "Add Post"}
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

export default PostAdd;
