import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import GenericFormLoader from "components/base/GenericFormLoader";


interface FormData {
    title: string;
    content: string;
    status: string;
    category: string;
    image: File | null;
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
        category: "",
        image: null,
    });
    const [categories, setCategories] = useState<[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editData) {
            setFormData(editData);
        }
    }, [editData]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = useCallback(async () => {
        const result = await apiCall(`/api/club/w-category`, {
            method: 'GET',
        });
        setCategories(result.data);
    }, []);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        setLoading(true)
        event.preventDefault();
        const form = event.currentTarget;

        if (form.checkValidity() === false) {
            event.stopPropagation();
        } else {
            try {
                const data = new FormData();
                data.append('title', formData.title);
                data.append('content', formData.content);
                data.append('status', formData.status);
                data.append('category[]', formData.category);

                if (formData.image) {
                    data.append('image', formData.image);
                }
                if (editData) {
                    await updatePost(data)
                } else {
                    await createPost(data)
                }
            } catch (error: any) {
                toast.error(`Error: ${error.message || 'Something went wrong'}`);
            }
        }

        setValidated(true);
        setLoading(false)
    };

    const createPost = async (data: any) => {
        try {
            const result = await apiCall('/api/club/w-post', {
                method: 'POST',
                body: data
            });
            if(result.data.success){
                navigate('/wordpress/posts/list');
            }
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const updatePost = async (data: any) => {
        try {
            const result = await apiCall(`/api/club/w-post/${_id}`, {
                method: 'PUT',
                body: data
            });
            if(result.data.success){
                navigate('/wordpress/posts/list');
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

    const handleImageChange = (e: any) => {
        const file = e.target.files[0];
        setFormData(prev => ({
            ...prev,
            image: file,
        }));
    }

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Post</h2>
            {loading && <GenericFormLoader />}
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
                                            {categories.map((category: any) => (
                                                <option key={category._id} value={category._id}>
                                                    {category.data.name}
                                                </option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select category.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={12}>
                                    <Form.Group controlId="image">
                                        <Form.Label>Upload Image</Form.Label>

                                        {/* Show preview if formData.image is a URL */}
                                        {typeof formData.image === 'string' && (
                                            <div className="mb-2">
                                                <img
                                                    src={formData.image}
                                                    alt="Preview"
                                                    style={{ width: 150, height: 'auto', borderRadius: 4 }}
                                                />
                                            </div>
                                        )}

                                        <Form.Control
                                            type="file"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please upload an image.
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
