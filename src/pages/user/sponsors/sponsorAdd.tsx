import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import CountryDropdown from "../members/createMember/CountryDropdown";
import Select, { MultiValue } from 'react-select';

interface FormData {
    image: File | null;
    previewImage: string | null;
    name?: string;
    packageLevel?: string[];
    industry?: string;
    phone?: string;
    phoneCountry?: string;
    email?: string;
    address1?: string;
    address2?: string;
    city?: string;
    zipCode?: string;
    country?: string;
    contactPersonName?: string;
    contactPersonPhoneCountry?: string;
    contactPersonPhone?: string;
    contactPersonRemarks?: string;
}

interface OptionType {
  value: string;
  label: string;
}

const SponsorAdd = () => {
    const packageOptions = ["Gold", "Silver", "Bronze"].map(item => ({
    value: item,
    label: item,
    }));
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state;
    const viewOnly = location.state?.viewOnly;
    const _id = location.state?._id;
    const [validated, setValidated] = useState<boolean>(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<FormData>({
        image: null as File | null,
        previewImage: editData?.imageUrl || null,
        name: '',
        packageLevel: [],
        industry: '',
        phone: '',
        phoneCountry: '',
        email: '',
        address1: '',
        address2: '',
        city: '',
        zipCode: '',
        country: '',
        contactPersonName: '',
        contactPersonPhoneCountry: '',
        contactPersonPhone: '',
        contactPersonRemarks: '',
    });
    const [selectedLevels, setSelectedLevels] = useState<MultiValue<OptionType>>([]);

    useEffect(() => {
        if (editData) {
            setFormData({
                ...editData,
                previewImage: editData.imageUrl || null
            });

            // Map the strings to option objects for react-select
            const selected = editData.packageLevel?.map((level: string) =>
                packageOptions.find(opt => opt.value === level)
            ).filter(Boolean) as { value: string; label: string }[];

            setSelectedLevels(selected);
        }

    }, [editData]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const selectedValues: string[] = selectedLevels.map((item: any) => item.value);
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            console.log('Form is invalid');
            event.stopPropagation();
        } else {
            try {
                const data = new FormData();
                Object.entries(formData).forEach(([key, value]) => {
                    // Optional: skip previewImage if not needed on backend
                    if (key === 'previewImage') return;
                    if (key === 'packageLevel') return;
                    if (value !== undefined && value !== null) {
                        data.append(key, value);
                    }
                })

                selectedValues.forEach(value => data.append('packageLevel[]', value));
                if (editData) {
                    await updateSponsor(data)
                } else {
                    await createSponsor(data)
                }
            } catch (error: any) {
                toast.error(`Error: ${error.message || 'Something went wrong'}`);
            }
        }

        setValidated(true);
    };

    const createSponsor = async (data: any) => {
        try {
            await apiCall('/api/club/sponsor', {
                method: 'POST',
                body: data
            });
            navigate('/sponsors/sponsor-list');
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const updateSponsor = async (data: any) => {
        try {
            await apiCall(`/api/club/sponsor/${_id}`, {
                method: 'PUT',
                body: data
            });
            navigate('/sponsors/sponsor-list');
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

    const handleCountryChange = (field: any, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };
    return (
        <div className="mb-9">
            <h2 className="mb-4">Add New Sponsor</h2>
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="mb-4 align-items-start">
                                <Col md={4} className="text-center mb-3 mb-md-0">
                                    <div
                                        className={`image-upload-box p-4 border rounded ${errors.image ? 'border-danger' : ''}`}
                                        style={{ position: "relative", cursor: "pointer", height: 150 }}
                                    >
                                        <label
                                            htmlFor="sponsor-image"
                                            style={{ cursor: "pointer", display: formData.previewImage ? "none" : "block" }}
                                        >
                                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                                <path d="M20 28V12M20 12L13 19M20 12L27 19" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <p className="mt-2 text-muted">Drop file here or <span className="upload-link text-primary">Upload</span> your logo</p>
                                        </label>

                                        <input
                                            type="file"
                                            id="sponsor-image"
                                            style={{ display: "none" }}
                                            onChange={handleFileChange}
                                            accept="image/*"
                                            required ={!editData && !formData.previewImage}
                                        />

                                        {formData.previewImage && (
                                            <div style={{ marginTop: 10, position: 'relative' }}>
                                                <img
                                                    src={formData.previewImage}
                                                    alt="Sponsor Logo"
                                                    style={{ width: "100%", height: "150px", objectFit: "contain" }}
                                                />
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    style={{
                                                        position: 'absolute',
                                                        top: 5,
                                                        right: 5,
                                                        padding: '0 6px',
                                                        fontSize: 12,
                                                    }}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRemoveImage();
                                                    }}
                                                    title="Remove"
                                                >
                                                    ×
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    {renderError('image')}
                                </Col>

                                <Col md={8}>
                                    <Form.Group className="mb-3">
                                        <Form.Control
                                            type="text"
                                            name="name"
                                            placeholder="Sponsor Name"
                                            value={formData.name || ''}
                                            onChange={onChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Select
                                            isMulti
                                            name="packageLevel"
                                            options={packageOptions}
                                            value={selectedLevels}
                                            onChange={setSelectedLevels} 
                                            />
                                    </Form.Group>

                                    <Form.Group>
                                        <Form.Control
                                            as="select"
                                            name="industry"
                                            value={formData.industry || ''}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Select Industry</option>
                                            <option value="Tech">Tech</option>
                                            <option value="Healthcare">Healthcare</option>
                                            <option value="Finance">Finance</option>
                                        </Form.Control>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="g-3 mb-3">
                                <Col md={6}>
                                    <Form.Group>
                                        <div className="d-flex align-items-start flex-column flex-md-row gap-2">
                                            <CountryDropdown
                                                value={formData.phoneCountry}
                                                onChange={(val: any) => handleCountryChange('phoneCountry', val)}
                                            />
                                                   <div className="w-100">
                                            <Form.Control
                                                name="phone"
                                                placeholder="Phone Number"
                                                value={formData.phone}
                                                onChange={onChange}
                                                required
                                            />
                                                   <Form.Control.Feedback type="invalid">
                                                    This field is required.
                                                </Form.Control.Feedback>
                                                </div>
                                        </div>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            value={formData.email || ''}
                                            onChange={onChange}
                                            isInvalid={!!errors.email}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            {errors.email || 'This field is required.'}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-3">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Control
                                            type="text"
                                            name="address1"
                                            placeholder="Address Line 1"
                                            value={formData.address1 || ''}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            This field is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Control
                                            type="text"
                                            name="address2"
                                            placeholder="Address Line 2"
                                            value={formData.address2 || ''}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            This field is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="g-3 mb-3">
                                <Col md={4}>
                                    <Form.Group>
                                        <Form.Control
                                            type="text"
                                            name="city"
                                            placeholder="City"
                                            value={formData.city || ''}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            This field is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group>
                                        <Form.Control
                                            type="text"
                                            name="zipCode"
                                            placeholder="Zip Code"
                                            value={formData.zipCode || ''}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            This field is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group >
                                        <Form.Select
                                            name="country"
                                            value={formData.country || ''}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Country</option>
                                            <option value="germany">Germany</option>
                                            <option value="switzerland">Switzerland</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select a country.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <br />
                            <Row className="g-3 mb-3"><Col><b>Contact Person</b></Col></Row>

                            <Row className="g-3 mb-3">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Control
                                            type="text"
                                            name="contactPersonName"
                                            placeholder="Contact Person Name"
                                            value={formData.contactPersonName || ''}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            This field is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <div className="d-flex align-items-start flex-column flex-md-row gap-2">
                                            <CountryDropdown
                                                value={formData.contactPersonPhoneCountry}
                                                onChange={(val: any) => handleCountryChange('contactPersonPhoneCountry', val)}
                                            />
                                            <div className="w-100">
                                                <Form.Control
                                                    name="contactPersonPhone"
                                                    placeholder="Contact Person Phone"
                                                    value={formData.contactPersonPhone || ''}
                                                    onChange={onChange}
                                                    required
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    This field is required.
                                                </Form.Control.Feedback>
                                            </div>
                                        </div>

                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="g-3 mb-4 mt-4">
                                <Col sm={12}>
                                    <Form.Group >
                                        <Form.Control
                                            as="textarea"
                                            rows={4}  // Adjust the number of rows for height
                                            name="contactPersonRemarks"
                                            placeholder="Remarks"
                                            value={formData.contactPersonRemarks}
                                            onChange={onChange}
                                            required
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Content.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={() => navigate('/sponsors/sponsor-list')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={viewOnly}>
                                    {editData ? "Update Sponsor" : "Add Sponsor"}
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

export default SponsorAdd;
