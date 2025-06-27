import { faLightbulb } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router-dom";
import { apiCall } from "helpers/api";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation } from 'react-router-dom';
import { Button, Form, Row, Col, Card } from "react-bootstrap";

const AddEvent = () => {
  const location = useLocation();
  const isEdit = location.state?.mode === 'edit';
  const navigate = useNavigate();
  const [form, setForm] = useState({
    eventName: location.state?.form?.eventName || "",
    eventDate: location.state?.form?.eventDate || "",
    eventTime: location.state?.form?.eventTime || "",
    eventLocation: location.state?.form?.eventLocation || "",
    eventType: location.state?.form?.eventType || "awayMatch",
    eventImageA: null as File | null,
    eventImageB: null as File | null,
    previewImageA: location.state?.form?.eventImageA || null,
    previewImageB: location.state?.form?.eventImageB || null,
    eventDescription: location.state?.form?.eventDescription || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'A' | 'B'
  ) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setForm((prev) => ({
        ...prev,
        [`eventImage${type}`]: file,
        [`previewImage${type}`]: URL.createObjectURL(file)
      }));

      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`eventImage${type}`];
        return newErrors;
      });
    }
  };

  const handleRemoveImage = (type: 'A' | 'B') => {
    if (type === 'A') {
      setForm(prev => ({
        ...prev,
        eventImageA: null,
        previewImageA: null
      }));
      const el = document.getElementById('event-imageA') as HTMLInputElement | null;
      if (el) el.value = '';
    } else {
      setForm(prev => ({
        ...prev,
        eventImageB: null,
        previewImageB: null
      }));
      const el = document.getElementById('event-imageB') as HTMLInputElement | null;
      if (el) el.value = '';
    }

    setErrors(prev => ({
      ...prev,
      [`eventImage${type}`]: `Image is required`
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!form.eventName) newErrors.eventName = "Event name is required";
    if (!form.eventDate) newErrors.eventDate = "Event date is required";
    if (!form.eventTime) newErrors.eventTime = "Event time is required";
    if (!form.eventLocation) newErrors.eventLocation = "Event location is required";
    if (!form.eventType) newErrors.eventType = "Event type is required";
    if (!form.eventDescription) newErrors.eventDescription = "Event description is required";
    if (!form.previewImageA && !form.eventImageA) newErrors.eventImageA = "Image is required";
    if (!form.previewImageB && !form.eventImageB) newErrors.eventImageB = "Image is required";


    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      if (isEdit) {
        const payload = {
          data: {
            eventName: form.eventName,
            eventDate: form.eventDate,
            eventTime: form.eventTime,
            eventLocation: form.eventLocation,
            eventType: form.eventType,
            eventDescription: form.eventDescription,

            // Only include image URLs if the images weren't removed
            ...(form.eventImageA === null && form.previewImageA === null ? {} : {
              imageUrlA: form.previewImageA
            }),
            ...(form.eventImageB === null && form.previewImageB === null ? {} : {
              imageUrlB: form.previewImageB
            })
          }
        };

        const formData = new FormData();
        formData.append('data', JSON.stringify(payload.data));
        if (form.eventImageA) formData.append('eventImageA', form.eventImageA);
        if (form.eventImageB) formData.append('eventImageB', form.eventImageB);

        if (form.eventImageA === null && form.previewImageA === null) {
          formData.append('removeImageA', 'true');
        }
        if (form.eventImageB === null && form.previewImageB === null) {
          formData.append('removeImageB', 'true');
        }

        await apiCall(`/api/club/event/${location.state?.eventId}`, {
          method: 'PUT',
          body: formData
        });
      }
      else {
        const formData = new FormData();
        formData.append('eventName', form.eventName);
        formData.append('eventDate', form.eventDate);
        formData.append('eventTime', form.eventTime);
        formData.append('eventLocation', form.eventLocation);
        formData.append('eventType', form.eventType);
        formData.append('eventDescription', form.eventDescription);

        if (form.eventImageA) formData.append('eventImageA', form.eventImageA);
        if (form.eventImageB) formData.append('eventImageB', form.eventImageB);

        await apiCall('/api/club/event', {
          method: 'POST',
          body: formData
        });
      }
      toast.success(isEdit ? 'Event updated successfully!' : 'Event created successfully!');
      navigate('/events/eventCalendar', { state: { refresh: true } });
    }
    catch (err: any) {
      toast.error(err.message || 'Something went wrong');
    }
  };


  const renderError = (field: string) => (
    errors[field] && (
      <div className="text-danger mt-1" style={{ fontSize: 13 }}>
        {errors[field]}
      </div>
    )
  );

  return (
    <div className="member-form-wrapper">
      <div className="container-fluid">

        <Row className="justify-content-center">
          <Col lg={10} md={12}>
            <Row>
              <div className="section-main mb-4">
                {isEdit ? 'Edit Event' : 'Add New Event'}
              </div>
              <Col lg={8} md={12}>
                <Card className="p-4 mb-4">
                  <Form onSubmit={handleSubmit} noValidate>
                    {/* Event Information Section */}
                    <div className="section-title mb-4">
                      Event Informations
                    </div>

                    <Row className="mb-4">
                      <Col md={12}>
                        <Form.Control
                          name="eventName"
                          placeholder="Event Name"
                          value={form.eventName}
                          onChange={handleChange}
                          isInvalid={!!errors.eventName}
                        />
                        {renderError('eventName')}
                      </Col>
                    </Row>

                    <Row className="mb-4">
                      <Col md={6}>
                        <Form.Control
                          type="date"
                          name="eventDate"
                          value={form.eventDate}
                          onChange={handleChange}
                          isInvalid={!!errors.eventDate}
                        />
                        {renderError('eventDate')}
                      </Col>
                      <Col md={6}>
                        <Form.Control
                          type="time"
                          name="eventTime"
                          placeholder="Event Time"
                          value={form.eventTime}
                          onChange={handleChange}
                          isInvalid={!!errors.eventTime}
                        />
                        {renderError('eventTime')}
                      </Col>
                    </Row>
                    <Row classTime="mb-4">
                      <Col md={12}>
                        <Form.Control
                          name="eventLocation"
                          placeholder="Event Location"
                          value={form.eventLocation}
                          onChange={handleChange}
                          isInvalid={!!errors.eventLocation}
                        />
                        {renderError('eventLocation')}
                      </Col>
                    </Row>

                    {/* Event Type Section */}
                    <div className="mt-6 section-title mb-4">
                      Event Type
                    </div>

                    <Row className="mb-4">
                      <Col md={12}>
                        <Form.Select
                          name="eventType"
                          value={form.eventType}
                          onChange={handleSelectChange}
                          isInvalid={!!errors.eventType}
                        >
                          <option value="awayMatch">Away Match</option>
                          <option value="homeMatch">Home Match</option>
                          <option value="training">Training</option>
                        </Form.Select>
                        {renderError('eventType')}

                      </Col>
                    </Row>

                    {/* Image Upload Section */}
                    <Row className="mb-4 align-items-center text-center text-md-start">
                      {/* Image A */}
                      <Col xs={12} md={5} className="mb-3 mb-md-0">
                        <div className="mb-4">
                          <div
                            className={`image-upload-box p-4 border rounded h-100 ${errors.eventImageA ? 'border-danger' : ''}`}
                            style={{ position: "relative", cursor: "pointer" }}
                          >
                            <label
                              className="upload-icon"
                              htmlFor="event-imageA"
                              style={{
                                cursor: "pointer",
                                display: form.previewImageA ? "none" : undefined,
                              }}
                            >
                              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <path
                                  d="M20 28V12M20 12L13 19M20 12L27 19"
                                  stroke="#8A8A8A"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </label>
                            <input
                              type="file"
                              id="event-imageA"
                              style={{ display: "none" }}
                              onChange={(e) => handleFileChange(e, "A")}
                              accept="image/*"
                            />
                            {!form.previewImageA && (
                              <p>
                                Drop file here or{" "}
                                <span
                                  className="upload-link"
                                  onClick={() =>
                                    document.getElementById("event-imageA")?.click()
                                  }
                                >
                                  Upload
                                </span>{" "}
                                your image
                              </p>
                            )}

                            {form.previewImageA && (
                              <div style={{
                                marginTop: 10,
                                position: 'relative',
                                width: '100%',
                                maxHeight: 200,
                                overflow: 'hidden'
                              }}>
                                <img
                                  src={form.previewImageA}
                                  alt="Preview A"
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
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
                                    handleRemoveImage('A');
                                  }}
                                  title="Remove"
                                >
                                  ×
                                </Button>
                              </div>
                            )}

                          </div>
                          {renderError('eventImageA')}
                        </div>
                      </Col>

                      {/* VS label */}
                      <Col
                        xs={12}
                        md={2}
                        className="d-flex justify-content-center align-items-center mb-3 mb-md-0"
                      >
                        <span className="fw-bold text-secondary fs-5">VS</span>
                      </Col>

                      {/* Image B */}
                      <Col xs={12} md={5}>
                        <div className="mb-4">
                          <div
                            className={`image-upload-box p-4 border rounded h-100 ${errors.eventImageB ? 'border-danger' : ''}`}
                            style={{ position: "relative", cursor: "pointer" }}
                          >
                            <label
                              className="upload-icon"
                              htmlFor="event-imageB"
                              style={{
                                cursor: "pointer",
                                display: form.previewImageB ? "none" : undefined,
                              }}
                            >
                              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <path
                                  d="M20 28V12M20 12L13 19M20 12L27 19"
                                  stroke="#8A8A8A"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </label>
                            <input
                              type="file"
                              id="event-imageB"
                              style={{ display: "none" }}
                              onChange={(e) => handleFileChange(e, "B")}
                              accept="image/*"
                            />
                            {!form.previewImageB && (
                              <p>
                                Drop file here or{" "}
                                <span
                                  className="upload-link"
                                  onClick={() =>
                                    document.getElementById("event-imageB")?.click()
                                  }
                                >
                                  Upload
                                </span>{" "}
                                your image
                              </p>
                            )}

                            {form.previewImageB && (
                              <div style={{
                                marginTop: 10,
                                position: 'relative',
                                width: '100%',
                                maxHeight: 200,
                                overflow: 'hidden'
                              }}>
                                <img
                                  src={form.previewImageB}
                                  alt="Preview B"
                                  style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                  }}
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
                                    handleRemoveImage('B');
                                  }}
                                  title="Remove"
                                >
                                  ×
                                </Button>
                              </div>
                            )}
                          </div>
                          {renderError('eventImageB')}
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col md={12}>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          name="eventDescription"
                          placeholder="Event Description"
                          value={form.eventDescription}
                          onChange={handleChange}
                          isInvalid={!!errors.eventDescription}
                        />
                        {renderError('eventDescription')}
                      </Col>
                    </Row>

                    <div className="text-end mt-4">
                      <Button type="submit" variant="primary" className="w-26">
                        {isEdit ? 'Update Event' : 'Add Event'}
                      </Button>
                    </div>
                  </Form>
                </Card>
              </Col>

              {/* Tips Sidebar */}
              <Col lg={4} md={12} className="tips-sidebar">
                <div className="tips-box">
                  <div className="tips-header">
                    <span className="tips-icon">💡</span>
                    <span className="tips-title">User Experience</span>
                  </div>
                  <ul className="tips-list">
                    <li>Let us take a look at what is connected and once off.</li>
                    <li>Send as an exit with another breakout on call kit.</li>
                    <li>Write down this video from cookies through email to chat agent.</li>
                    <li>Extend out all other solution insights.</li>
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

export default AddEvent;