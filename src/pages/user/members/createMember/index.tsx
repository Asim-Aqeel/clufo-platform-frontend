import React, { useState, ChangeEvent, FormEvent } from 'react';
import { Form, Row, Col, Button, Card, Modal } from 'react-bootstrap';
import './index.css';
import CountryDropdown from './CountryDropdown';
import { apiCall } from 'helpers/api';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';

// Field label mapping
const fieldLabels: { [key: string]: string } = {
  firstName: 'First Name',
  lastName: 'Last Name',
  birthday: 'Birthday',
  nationality: 'Nationality',
  gender: 'Gender',
  phone: 'Phone Number',
  ssn: 'Social Security Number (AHV)',
  iban: 'IBAN',
  email: 'Email',
  memberType: 'Member Type',
  fatherName: 'Father Name',
  fatherContact: 'Father Contact Number',
  motherName: 'Mother Name',
  motherContact: 'Mother Contact Number',
  corrAddr1: 'Correspondence Address Line 1',
  corrCity: 'Correspondence City',
  corrZip: 'Correspondence Zip',
  corrCountry: 'Correspondence Country',
  billAddr1: 'Billing Address Line 1',
  billCity: 'Billing City',
  billZip: 'Billing Zip',
  billCountry: 'Billing Country',
  playerPosition: 'Player Position',
  playerTeam: 'Player Team',
  membershipType: 'Membership Type',
  membershipExpire: 'Membership Expire Date',
  paymentStatus: 'Payment Status',
};

const genderOptions = ['Male', 'Female', 'Other'];
const memberTypes = ['Standard', 'Premium', 'VIP'];
const teamOptions = ['Team A', 'Team B', 'Team C'];
const paymentStatusOptions = ['Paid', 'Pending', 'Overdue'];

const countryList = [
  { label: 'Germany', value: 'DE' },
  { label: 'Switzerland', value: 'CH' },
  { label: 'Austria', value: 'AT' },
];

type FieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'dropdown' | 'radio';

interface CustomField {
  name: string;
  value: string | boolean;
  type: FieldType;
  options?: string;
}

interface FormState {
  image: File | null;
  firstName: string;
  lastName: string;
  birthday: string;
  nationality: string;
  gender: string;
  phoneCountry: string;
  phone: string;
  ssnCountry: string;
  ssn: string;
  iban: string;
  email: string;
  memberType: string;
  fatherName: string;
  fatherContactCountry: string;
  fatherContact: string;
  motherName: string;
  motherContactCountry: string;
  motherContact: string;
  primaryParent: 'father' | 'mother';
  emergency1Name: string;
  emergency1Country: string;
  emergency1Contact: string;
  emergency2Name: string;
  emergency2Country: string;
  emergency2Contact: string;
  corrAddr1: string;
  corrAddr2: string;
  corrCity: string;
  corrZip: string;
  corrCountry: string;
  billAddr1: string;
  billAddr2: string;
  billCity: string;
  billZip: string;
  billCountry: string;
  playerPosition: string;
  playerTeam: string;
  membershipType: string;
  membershipExpire: string;
  paymentStatus: string;
  customFields: CustomField[];
}

interface ErrorState {
  [key: string]: string;
}

const fieldTypes = [
  { label: 'Text', value: 'text' },
  { label: 'Textarea', value: 'textarea' },
  { label: 'Number', value: 'number' },
  { label: 'Checkbox', value: 'checkbox' },
  { label: 'Dropdown', value: 'dropdown' },
  { label: 'Radio', value: 'radio' },
];

const initialState: FormState = {
  image: null,
  firstName: '',
  lastName: '',
  birthday: '',
  nationality: '',
  gender: '',
  phoneCountry: '',
  phone: '',
  ssnCountry: '',
  ssn: '',
  iban: '',
  email: '',
  memberType: '',
  fatherName: '',
  fatherContactCountry: '',
  fatherContact: '',
  motherName: '',
  motherContactCountry: '',
  motherContact: '',
  primaryParent: 'father',
  emergency1Name: '',
  emergency1Country: '',
  emergency1Contact: '',
  emergency2Name: '',
  emergency2Country: '',
  emergency2Contact: '',
  corrAddr1: '',
  corrAddr2: '',
  corrCity: '',
  corrZip: '',
  corrCountry: '',
  billAddr1: '',
  billAddr2: '',
  billCity: '',
  billZip: '',
  billCountry: '',
  playerPosition: '',
  playerTeam: '',
  membershipType: '',
  membershipExpire: '',
  paymentStatus: '',
  customFields: [],
};

const CreateMember: React.FC = () => {
    let {state} = useLocation()
    console.warn("state",state)
  const [customFieldUI, setCustomFieldUI] = useState<boolean>(false);
  const [customField, setCustomField] = useState<CustomField>({
    name: '',
    value: '',
    type: 'text',
    options: '',
  });
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editField, setEditField] = useState<CustomField>({
    name: '',
    value: '',
    type: 'text',
    options: '',
  });
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<ErrorState>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  function calculateAge(birthday: string): number | null {
    if (!birthday) return null;
    const birth = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  const age = calculateAge(form.birthday);
  const showParents = typeof age === 'number' && age < 16;

  // Required fields: Use keyof FormState for type-safety
  const requiredFields: (keyof FormState)[] = [
    'firstName', 'lastName', 'birthday', 'nationality', 'gender',
    'phone', 'ssn', 'iban', 'email', 'memberType',
    'corrAddr1', 'corrCity', 'corrZip', 'corrCountry',
    'billAddr1', 'billCity', 'billZip', 'billCountry',
    'playerPosition', 'playerTeam', 'membershipType', 'membershipExpire', 'paymentStatus',
    ...(showParents ? (['fatherName', 'fatherContact', 'motherName', 'motherContact'] as any[]) : [])

  ];

  // Custom field input change
  const handleCustomFieldInput = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setCustomField({ ...customField, [e.target.name]: e.target.value });
  };

  const handleCustomFieldTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setCustomField({ ...customField, type: e.target.value as FieldType, options: '' });
  };

  const handleCustomFieldAdd = () => {
    if (!customField.name.trim()) return;
    if (form.customFields.some(f => f.name.toLowerCase() === customField.name.trim().toLowerCase())) {
      alert("Custom field name must be unique.");
      return;
    }
    setForm(f => ({
      ...f,
      customFields: [...f.customFields, { ...customField, name: customField.name.trim() }],
    }));
    setCustomField({ name: '', value: '', type: 'text', options: '' });
    setCustomFieldUI(false);
  };

  const handleCustomFieldRemove = (idx: number) => {
    setForm(f => ({
      ...f,
      customFields: f.customFields.filter((_, i) => i !== idx),
    }));
    if (editingIndex === idx) {
      setEditingIndex(null);
      setEditField({ name: '', value: '', type: 'text', options: '' });
    }
  };

  const handleEditCustomField = (idx: number) => {
    setEditingIndex(idx);
    setEditField({ ...form.customFields[idx] });
  };

  const handleEditFieldInput = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditField({ ...editField, [e.target.name]: e.target.value });
  };

  const handleEditFieldTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setEditField({ ...editField, type: e.target.value as FieldType, options: '' });
  };

  // For all non-custom fields
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Country dropdowns
  const handleCountryChange = (field: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const newErrors: ErrorState = {};
    requiredFields.forEach(f => {
      if (!form[f]) newErrors[f] = `${fieldLabels[f as string] || f} is required`;
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Send as FormData so image can be uploaded
      const data = new FormData();
      Object.keys(form).forEach((key) => {
        const value = form[key as keyof FormState];
        if (key === 'customFields') {
          data.append(key, JSON.stringify(value));
        } else if (key === 'image' && value) {
          data.append('image', value as Blob);
        } else if (value !== undefined && value !== null) {
          data.append(key, value as string);
        }
      });
      // API call here
        try {
            const result = await apiCall(`/api/club/member`, {
                method: 'POST',
                body: data,
            });

            if(result?.clubId){
                // reset form and errors
                toast.success("Member created successfully!");
            }
        } catch (error: any) {
            toast.error(error.message);
        }
    }
  };

  const handleUpdateCustomField = () => {
    if (!editField.name.trim()) return;
    if (form.customFields.some((f, idx) => idx !== editingIndex && f.name.toLowerCase() === editField.name.trim().toLowerCase())) {
      alert("Custom field name must be unique.");
      return;
    }
    setForm(f => ({
      ...f,
      customFields: f.customFields.map((field, idx) =>
        idx === editingIndex ? { ...editField, name: editField.name.trim() } : field,
      ),
    }));
    setEditingIndex(null);
    setEditField({ name: '', value: '', type: 'text', options: '' });
  };

  const renderError = (field: string) =>
    errors[field] && <div className="text-danger mt-1" style={{ fontSize: 13 }}>{errors[field]}</div>;

  const handleImageClick = () => {
    if (imagePreview) setShowModal(true);
  };

  const handleRemoveImage = () => {
    setForm(prev => ({ ...prev, image: null }));
    setImagePreview(null);
    setShowModal(false);
    const el = document.getElementById('member-image') as HTMLInputElement | null;
    if (el) el.value = '';
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setForm(prev => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="member-form-wrapper">
      <div className="container-fluid">
        <Row className="justify-content-center">
          <Col lg={10} md={12}>
            <Row>
            <div className="section-main mb-4">Create New Member</div>
              <Col lg={8} md={12}>
              <Card className="p-4">
                    <Form onSubmit={handleSubmit} noValidate>
                        <div className="section-title mb-4">Personal Informations</div>
                        <Row className='mb-6'>
                            <Col md={5}>
                                <div className="image-upload-box" style={{ position: 'relative', cursor: 'pointer' }}>
                                    {/* Hide icon if preview is showing */}
                                    <label
                                        className="upload-icon"
                                        htmlFor="member-image"
                                        style={{ cursor: 'pointer', display: imagePreview ? 'none' : undefined }}
                                    >
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                            <path d="M20 28V12M20 12L13 19M20 12L27 19" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </label>
                                    <input
                                        type="file"
                                        id="member-image"
                                        style={{ display: 'none' }}
                                        onChange={handleFileChange}
                                        accept="image/*"
                                    />
                                    {!imagePreview && (
                                        <p>
                                            Drop file here or{' '}
                                            <span className="upload-link" onClick={() =>  document.getElementById('member-image').click()}>
                                                Upload
                                            </span>{' '}
                                            your image
                                        </p>
                                    )}
                                    <small className="recommended-size">Recommended size: 200 × 200 px</small>

                                    {/* Thumbnail preview */}
                                    {imagePreview && (
                                        <div
                                            style={{
                                                marginTop: 10,
                                                width: 100,
                                                height: 100,
                                                borderRadius: 8,
                                                overflow: 'hidden',
                                                border: '1px solid #e0e0e0',
                                                cursor: 'pointer',
                                                position: 'relative'
                                            }}
                                            onClick={handleImageClick}
                                            title="Click to preview"
                                        >
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                            {/* Remove button */}
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                style={{
                                                    position: 'absolute',
                                                    top: 2,
                                                    right: 2,
                                                    padding: '0 6px',
                                                    fontSize: 12,
                                                }}
                                                onClick={e => {
                                                    e.stopPropagation();
                                                    handleRemoveImage();
                                                }}
                                                title="Remove"
                                            >×</Button>
                                        </div>
                                    )}
                                    {form.image && !imagePreview && (
                                        <div className="mt-2">
                                            <small>Selected: {form.image.name}</small>
                                        </div>
                                    )}
                                </div>
                                {/* Modal for full preview */}
                                <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                                    <Modal.Body style={{ padding: 0 }}>
                                        <img src={imagePreview || ''} alt="Preview Large" style={{ width: '100%', height: 'auto' }} />
                                    </Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                                            Close
                                        </Button>
                                        <Button variant="danger" onClick={handleRemoveImage}>
                                            Remove Image
                                        </Button>
                                    </Modal.Footer>
                                </Modal>
                            </Col>

                            <Col md={7}>
                                <Row>
                                    <Col md={12} className="mb-3">
                                        <Form.Control
                                            name="firstName"
                                            placeholder="First Name"
                                            value={form.firstName}
                                            onChange={handleChange}
                                            isInvalid={!!errors.firstName}
                                        />
                                        {renderError('firstName')}
                                    </Col>
                                    <Col md={12} className="mb-3">
                                        <Form.Control
                                            name="lastName"
                                            placeholder="Last Name"
                                            value={form.lastName}
                                            onChange={handleChange}
                                            isInvalid={!!errors.lastName}
                                        />
                                        {renderError('lastName')}
                                    </Col>
                                    <Col md={12} className="mb-3">
                                        <Form.Control
                                            type="date"
                                            name="birthday"
                                            value={form.birthday}
                                            onChange={handleChange}
                                            isInvalid={!!errors.birthday}
                                        />
                                        {renderError('birthday')}
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                        <Row className='mt-4'>
                            <Col md={6} className="mb-4 \">
                                <div className='d-flex align-items-center'>
                                    <CountryDropdown value={form.nationality} handelChange={(val:any) => handleCountryChange('nationality', val)} />
                                    <Form.Select
                                        name="nationality"
                                        value={form.nationality}
                                        onChange={handleChange}
                                        className=""
                                        isInvalid={!!errors.nationality}
                                    >
                                        <option value="">Select Nationality</option>
                                        {countryList.map(c => <option value={c.value} key={c.value}>{c.label}</option>)}
                                    </Form.Select>
                                </div>
                                {renderError('nationality')}

                            </Col>
                            <Col md={6} className="mb-4">
                                <Form.Select
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                    isInvalid={!!errors.gender}
                                >
                                    <option value="">Gender</option>
                                    {genderOptions.map(opt => <option value={opt} key={opt}>{opt}</option>)}
                                </Form.Select>
                                {renderError('gender')}
                            </Col>
                            <Col md={6} className="mb-4 ">
                                <div className='d-flex align-items-center'>
                                    <CountryDropdown value={form.phoneCountry} handelChange={(val: any) => handleCountryChange('phoneCountry', val)} />
                                    <Form.Control
                                        className=""
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={form.phone}
                                        onChange={handleChange}
                                        isInvalid={!!errors.phone}
                                    />
                                </div>
                                {renderError('phone')}
                            </Col>
                            <Col md={6} className="mb-4 ">
                                <div className='d-flex align-items-center'>
                                    <CountryDropdown value={form.ssnCountry} handelChange={(val) => handleCountryChange('ssnCountry', val)} />
                                    <Form.Control
                                        className=""
                                        name="ssn"
                                        placeholder="Social Security Number (AHV)"
                                        value={form.ssn}
                                        onChange={handleChange}
                                        isInvalid={!!errors.ssn}
                                    />
                                </div>
                                {renderError('ssn')}
                            </Col>
                            <Col md={6} className="mb-4">
                                <Form.Control
                                    name="iban"
                                    placeholder="IBAN"
                                    value={form.iban}
                                    onChange={handleChange}
                                    isInvalid={!!errors.iban}
                                />
                                {renderError('iban')}
                            </Col>
                            <Col md={6} className="mb-4">
                                <Form.Control
                                    name="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    isInvalid={!!errors.email}
                                />
                                {renderError('email')}
                            </Col>
                            <Col md={6} className="mb-4">
                                <Form.Select
                                    name="memberType"
                                    value={form.memberType}
                                    onChange={handleChange}
                                    isInvalid={!!errors.memberType}
                                >
                                    <option value="">Select Member Type</option>
                                    {memberTypes.map(type => <option value={type} key={type}>{type}</option>)}
                                </Form.Select>
                                {renderError('memberType')}
                            </Col>
                        </Row>
                        {showParents ? <><div className="section-title mt-4 mb-2 d-flex align-items-center mb-4">
                            <span>Parents Informations</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                            <Row className="align-items-center mb-2">
                                <Col md={6} className="mb-2">
                                    <Form.Control
                                        name="fatherName"
                                        placeholder="Father Name"
                                        value={form.fatherName}
                                        onChange={handleChange}
                                        isInvalid={!!errors.fatherName}
                                    />
                                    {renderError('fatherName')}
                                </Col>
                                <Col md={6} className="mb-2">
                                    <div className='d-flex align-items-center'>
                                        <div className="flag-dropdown ">
                                            <CountryDropdown value={form.fatherContactCountry} handelChange={(val) => handleCountryChange('fatherContactCountry', val)} />
                                        </div>
                                        <Form.Control
                                            name="fatherContact"
                                            placeholder="Parent Contact Number"
                                            value={form.fatherContact}
                                            onChange={handleChange}
                                            isInvalid={!!errors.fatherContact}
                                        />
                                        <input
                                            type="radio"
                                            name="primaryParent"
                                            className="ms-2 radio-custom"
                                            checked={form.primaryParent === 'father'}
                                            onChange={() => setForm(f => ({ ...f, primaryParent: 'father' }))}
                                        />
                                    </div>
                                    {renderError('fatherContact')}

                                </Col>
                            </Row>
                            <Row className="align-items-center mb-2">
                                <Col md={6} className="mb-2">
                                    <Form.Control
                                        name="motherName"
                                        placeholder="Mother Name"
                                        value={form.motherName}
                                        onChange={handleChange}
                                        isInvalid={!!errors.motherName}
                                    />
                                    {renderError('motherName')}
                                </Col>
                                <Col md={6} className="mb-2 ">
                                    <div className='d-flex align-items-center'>
                                        <div className="flag-dropdown">
                                            <CountryDropdown value={form.motherContactCountry} handelChange={(val) => handleCountryChange('motherContactCountry', val)} />
                                        </div>
                                        <Form.Control
                                            name="motherContact"
                                            placeholder="Parent Contact Number"
                                            value={form.motherContact}
                                            onChange={handleChange}
                                            isInvalid={!!errors.motherContact}
                                        />
                                        <input
                                            type="radio"
                                            name="primaryParent"
                                            className="ms-2 radio-custom"
                                            checked={form.primaryParent === 'mother'}
                                            onChange={() => setForm(f => ({ ...f, primaryParent: 'mother' }))}
                                        />
                                    </div>
                                    {renderError('motherContact')}

                                </Col>
                            </Row>
                            <div className="form-note">Tick the radio button of right side for primary contact person</div></> : ""}


                        {/* Emergency Contacts */}
                        <div className="section-title mt-4 mb-2 mb-4 d-flex align-items-center">
                            <span>Emergency Contact</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                        <Row className="align-items-center mb-2">
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="emergency1Name"
                                    placeholder="Contact 1 Name"
                                    value={form.emergency1Name}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col md={6} className="mb-2 d-flex align-items-center">
                                <div className="flag-dropdown me-2">
                                    <CountryDropdown value={form.emergency1Country} handelChange={(val) => handleCountryChange('emergency1Country', val)} />
                                </div>
                                <Form.Control
                                    name="emergency1Contact"
                                    placeholder="Contact person 1 Number"
                                    value={form.emergency1Contact}
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>
                        <Row className="align-items-center mb-2">
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="emergency2Name"
                                    placeholder="Contact 2 Name"
                                    value={form.emergency2Name}
                                    onChange={handleChange}
                                />
                            </Col>
                            <Col md={6} className="mb-2 d-flex align-items-center">
                                <div className="flag-dropdown me-2">
                                    <CountryDropdown value={form.emergency2Country} handelChange={(val) => handleCountryChange('emergency2Country', val)} />
                                </div>
                                <Form.Control
                                    name="emergency2Contact"
                                    placeholder="Contact person 2 Number"
                                    value={form.emergency2Contact}
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>

                        {/* Correspondence Address */}
                        <div className="section-title mt-4 mb-2 mb-4 d-flex align-items-center">
                            <span>Correspondence Address</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                        <Row className="mb-2">
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="corrAddr1"
                                    placeholder="Address Line 1"
                                    value={form.corrAddr1}
                                    onChange={handleChange}
                                    isInvalid={!!errors.corrAddr1}
                                />
                                {renderError('corrAddr1')}
                            </Col>
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="corrAddr2"
                                    placeholder="Address Line 2"
                                    value={form.corrAddr2}
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>
                        <Row className="mb-2">
                            <Col md={3} className="mb-2">
                                <Form.Control
                                    name="corrCity"
                                    placeholder="City"
                                    value={form.corrCity}
                                    onChange={handleChange}
                                    isInvalid={!!errors.corrCity}
                                />
                                {renderError('corrCity')}
                            </Col>
                            <Col md={4} className="mb-2">
                                <Form.Control
                                    name="corrZip"
                                    placeholder="Zip code"
                                    value={form.corrZip}
                                    onChange={handleChange}
                                    isInvalid={!!errors.corrZip}
                                />
                                {renderError('corrZip')}
                            </Col>
                            <Col md={5} className="mb-2 ">
                                <div className='d-flex align-items-center'>
                                    <div className="flag-dropdown me-2" />
                                    <Form.Select
                                        name="corrCountry"
                                        value={form.corrCountry}
                                        onChange={handleChange}
                                        isInvalid={!!errors.corrCountry}
                                    >
                                        <option value="">Select Country</option>
                                        {countryList.map(c => <option value={c.value} key={c.value}>{c.label}</option>)}
                                    </Form.Select>
                                </div>
                                {renderError('corrCountry')}
                            </Col>
                        </Row>

                        {/* Billing Address */}
                        <div className="section-title mt-4 mb-2 d-flex align-items-center mb-4">
                            <span>Billing Address</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                        <Row className="mb-2">
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="billAddr1"
                                    placeholder="Address Line 1"
                                    value={form.billAddr1}
                                    onChange={handleChange}
                                    isInvalid={!!errors.billAddr1}
                                />
                                {renderError('billAddr1')}
                            </Col>
                            <Col md={6} className="mb-2">
                                <Form.Control
                                    name="billAddr2"
                                    placeholder="Address Line 2"
                                    value={form.billAddr2}
                                    onChange={handleChange}
                                />
                            </Col>
                        </Row>
                        <Row className="mb-2">
                            <Col md={3} className="mb-2">
                                <Form.Control
                                    name="billCity"
                                    placeholder="City"
                                    value={form.billCity}
                                    onChange={handleChange}
                                    isInvalid={!!errors.billCity}
                                />
                                {renderError('billCity')}
                            </Col>
                            <Col md={4} className="mb-2">
                                <Form.Control
                                    name="billZip"
                                    placeholder="Zip code"
                                    value={form.billZip}
                                    onChange={handleChange}
                                    isInvalid={!!errors.billZip}
                                />
                                {renderError('billZip')}
                            </Col>
                            <Col md={5} className="mb-2 d-flex align-items-center">
                                <div className="flag-dropdown me-2" />
                                <Form.Select
                                    name="billCountry"
                                    value={form.billCountry}
                                    onChange={handleChange}
                                    isInvalid={!!errors.billCountry}
                                >
                                    <option value="">Select Country</option>
                                    {countryList.map(c => <option value={c.value} key={c.value}>{c.label}</option>)}
                                </Form.Select>
                                {renderError('billCountry')}
                            </Col>
                        </Row>

                        {/* Player Information Section */}
                        <div className="section-title mt-4 mb-2 mb-4 d-flex align-items-center">
                            <span>Player Information</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                        <Row className="align-items-center mb-3">
                            <Col md={6} className="mb-3">
                                <Form.Control
                                    name="playerPosition"
                                    placeholder="Player Position"
                                    value={form.playerPosition}
                                    onChange={handleChange}
                                    isInvalid={!!errors.playerPosition}
                                />
                                {renderError('playerPosition')}
                            </Col>
                            <Col md={6} className="mb-3">
                                <Form.Select
                                    name="playerTeam"
                                    value={form.playerTeam}
                                    onChange={handleChange}
                                    isInvalid={!!errors.playerTeam}
                                >
                                    <option value="">Select Team</option>
                                    {teamOptions.map(opt => <option value={opt} key={opt}>{opt}</option>)}
                                </Form.Select>
                                {renderError('playerTeam')}
                            </Col>
                        </Row>

                        {/* Membership Information Section */}
                        <div className="section-title mt-4 mb-2 mb-4 d-flex align-items-center">
                            <span>Membership Information</span>
                            <div className="flex-grow-1 ms-3 me-2" style={{ borderBottom: '1px solid #e5e7eb' }} />
                        </div>
                        <Row className="align-items-center mb-3">

                            <Col md={6} className="mb-3">
                                <Form.Control
                                    name="membershipType"
                                    placeholder="Membership Type"
                                    value={form.membershipType}
                                    onChange={handleChange}
                                    isInvalid={!!errors.membershipType}
                                />
                                {renderError('membershipType')}
                            </Col>
                            <Col md={6} className="mb-3 ">
                                <div className='d-flex align-items-center'>
                                    <Form.Control
                                        type="date"
                                        name="membershipExpire"
                                        value={form.membershipExpire}
                                        onChange={handleChange}
                                        isInvalid={!!errors.membershipExpire}
                                    />
                                </div>
                                {renderError('membershipExpire')}
                            </Col>
                            <Col md={6} className="mb-3">
                                <Form.Select
                                    name="paymentStatus"
                                    value={form.paymentStatus}
                                    onChange={handleChange}
                                    isInvalid={!!errors.paymentStatus}
                                >
                                    <option value="">Payment Stats</option>
                                    {paymentStatusOptions.map(opt => <option value={opt} key={opt}>{opt}</option>)}
                                </Form.Select>
                                {renderError('paymentStatus')}
                            </Col>
                            {/* Custom Field UI */}
                            <Col md={12} className="mb-3">
                                {!customFieldUI && (
                                    <Button variant="link" className="p-0 add-custom-fields" onClick={() => setCustomFieldUI(true)}>
                                        <span style={{ color: "#16A1E7", fontWeight: 500 }}>&#x2795; Add Custom Fields</span>
                                    </Button>
                                )}
                                {customFieldUI && (
                                    <div className="d-flex align-items-center mb-2 flex-wrap gap-2">
                                        <Form.Select
                                            name="type"
                                            value={customField.type}
                                            onChange={handleCustomFieldTypeChange}
                                            className="me-2"
                                            style={{ width: 120 }}
                                        >
                                            {fieldTypes.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                        </Form.Select>
                                        <Form.Control
                                            placeholder="Custom Field Name"
                                            className="me-2"
                                            name="name"
                                            value={customField.name}
                                            onChange={handleCustomFieldInput}
                                            style={{ width: 140 }}
                                        />
                                        {/* Conditionally render options input if needed */}
                                        {(customField.type === 'dropdown' || customField.type === 'radio') && (
                                            <Form.Control
                                                placeholder="Options (comma separated)"
                                                className="me-2"
                                                name="options"
                                                value={customField.options}
                                                onChange={handleCustomFieldInput}
                                                style={{ width: 180 }}
                                            />
                                        )}
                                        {/* For checkbox, no value needed */}
                                        {!(customField.type === 'checkbox') && customField.type !== 'dropdown' && customField.type !== 'radio' && (
                                            <Form.Control
                                                placeholder="Custom Field Value"
                                                className="me-2"
                                                name="value"
                                                value={customField.value}
                                                onChange={handleCustomFieldInput}
                                                style={{ width: 140 }}
                                            />
                                        )}
                                        <Button size="sm" variant="success" className="me-2" onClick={handleCustomFieldAdd}>Add</Button>
                                        <Button size="sm" variant="outline-secondary" onClick={() => setCustomFieldUI(false)}>Cancel</Button>
                                    </div>
                                )}

                                {/* LIST */}
                                {form.customFields.map((f, idx) => (
                                    editingIndex === idx ? (
                                    <Row className="align-items-center mb-1" key={idx}>
                                        <Col md={2}>
                                        <Form.Select
                                            name="type"
                                            value={editField.type}
                                            onChange={handleEditFieldTypeChange}
                                        >
                                            {fieldTypes.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                        </Form.Select>
                                        </Col>
                                        <Col md={3}>
                                        <Form.Control
                                            name="name"
                                            value={editField.name}
                                            onChange={handleEditFieldInput}
                                            placeholder="Name"
                                        />
                                        </Col>
                                        {(editField.type === 'dropdown' || editField.type === 'radio') && (
                                        <Col md={3}>
                                            <Form.Control
                                            name="options"
                                            value={editField.options}
                                            onChange={handleEditFieldInput}
                                            placeholder="Options (comma separated)"
                                            />
                                        </Col>
                                        )}
                                        {!(editField.type === 'checkbox') && editField.type !== 'dropdown' && editField.type !== 'radio' && (
                                        <Col md={3}>
                                            <Form.Control
                                            name="value"
                                            value={editField.value}
                                            onChange={handleEditFieldInput}
                                            placeholder="Value"
                                            />
                                        </Col>
                                        )}
                                        <Col md={4} className="d-flex gap-1">
                                        <Button size="sm" variant="success" onClick={handleUpdateCustomField}>Save</Button>
                                        <Button size="sm" variant="outline-secondary" onClick={() => setEditingIndex(null)}>Cancel</Button>
                                        </Col>
                                    </Row>
                                    ) : (
                                        <Row className="align-items-center mb-1" key={idx}>
                                            {/* <Col md={2}>
                                                <span style={{ textTransform: 'capitalize' }}>{f.type}</span>
                                            </Col>
                                            <Col md={3}>
                                                <Form.Control disabled value={f.name} />
                                            </Col> */}
                                            {/* Dropdown & Radio as real, controlled fields */}
                                            {(f.type === 'dropdown' || f.type === 'radio') && (
                                                <Col md={3}>
                                                    {f.type === 'dropdown' && (
                                                        <Form.Select
                                                            value={f.value}
                                                            onChange={e => {
                                                                const val = e.target.value;
                                                                setForm((prev: any) => ({
                                                                    ...prev,
                                                                    customFields: prev.customFields.map((cf, cidx) =>
                                                                        cidx === idx ? { ...cf, value: val } : cf
                                                                    )
                                                                }));
                                                            }}
                                                        >
                                                            <option value="">Select...</option>
                                                            {(f.options || '').split(',').map(opt =>
                                                                <option key={opt.trim()} value={opt.trim()}>{opt.trim()}</option>
                                                            )}
                                                        </Form.Select>
                                                    )}
                                                    {f.type === 'radio' && (
                                                        <div>
                                                            {(f.options || '').split(',').map(opt =>
                                                                <Form.Check
                                                                    inline
                                                                    key={opt.trim()}
                                                                    label={opt.trim()}
                                                                    name={`radio-${idx}`}
                                                                    type="radio"
                                                                    value={opt.trim()}
                                                                    checked={f.value === opt.trim()}
                                                                    onChange={e => {
                                                                        const val = e.target.value;
                                                                        setForm((prev: any) => ({
                                                                            ...prev,
                                                                            customFields: prev.customFields.map((cf, cidx) =>
                                                                                cidx === idx ? { ...cf, value: val } : cf
                                                                            )
                                                                        }));
                                                                    }}
                                                                />
                                                            )}
                                                        </div>
                                                    )}
                                                </Col>
                                            )}
                                            {/* Checkbox */}
                                            {f.type === 'checkbox' && (
                                                <Col md={3}>
                                                    <Form.Check
                                                        type="checkbox"
                                                        label={f.name}
                                                        checked={f.value === 'true' || f.value === true}
                                                        onChange={e => {
                                                            const checkedVal = e.target.checked;
                                                            setForm((prev: any) => ({
                                                                ...prev,
                                                                customFields: prev.customFields.map((cf, cidx) =>
                                                                    cidx === idx ? { ...cf, value: checkedVal } : cf
                                                                )
                                                            }));
                                                        }}
                                                    />
                                                </Col>
                                            )}
                                            {/* Text/Textarea/Number */}
                                            {(['text', 'number', 'textarea'].includes(f.type)) && (
                                                <Col md={3}>
                                                    {f.type === 'textarea' ? (
                                                        <Form.Control
                                                            as="textarea"
                                                            rows={1}
                                                            value={f.value}
                                                            onChange={e => {
                                                                const val = e.target.value;
                                                                setForm((prev: any) => ({
                                                                    ...prev,
                                                                    customFields: prev.customFields.map((cf, cidx) =>
                                                                        cidx === idx ? { ...cf, value: val } : cf
                                                                    )
                                                                }));
                                                            }}
                                                        />
                                                    ) : (
                                                        <Form.Control
                                                            type={f.type}
                                                            value={f.value}
                                                            onChange={e => {
                                                                const val = e.target.value;
                                                                setForm((prev: any) => ({
                                                                    ...prev,
                                                                    customFields: prev.customFields.map((cf, cidx) =>
                                                                        cidx === idx ? { ...cf, value: val } : cf
                                                                    )
                                                                }));
                                                            }}
                                                        />
                                                    )}
                                                </Col>
                                            )}
                                            <Col md={4} className="d-flex gap-1">
                                                <Button size="sm" variant="warning" onClick={() => handleEditCustomField(idx)}>Edit</Button>
                                                <Button size="sm" variant="danger" onClick={() => handleCustomFieldRemove(idx)}>Remove</Button>
                                            </Col>
                                        </Row>
                                    )
                                ))}

                            </Col>
                        </Row>
                        <Button type="submit" className="w-100 mt-2" variant="primary">Create Member</Button>
                    </Form>
                </Card>
       
              </Col>
              {/* Tips Sidebar */}
              <Col lg={4} md={12} className="tips-sidebar">
                <div className="tips-box">
                  <div className="tips-header">
                    <span className="tips-icon">💡</span>
                    <span className="tips-title">Tips adding user</span>
                  </div>
                  <ul className="tips-list">
                    <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li>Sed ut ante quis velit sodales interdum at vel elit.</li>
                    <li>Nunc dictum nibh vitae ipsum sodales pharetra finibus sit amet quam.</li>
                    <li>Donec ut dui id diam dapibus fringilla.</li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default CreateMember;