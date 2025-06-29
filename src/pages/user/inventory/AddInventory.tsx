import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilSearch, UilPlusCircle, UilUpload, UilTimesCircle } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLightbulb,
    faBars,
    faThLarge
} from '@fortawesome/free-solid-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import InventoryListToolBar from "./InvenotryListToolBar";

import { useDropzone } from 'react-dropzone';

const AddInventory = () => {
    const navigate = useNavigate();
    const location = useLocation()
    const { inventoryItem } = location.state || {};
    const initialState = {
        itemName: "",
        status: "",
        sponsoredBy: "",
        assignedToTeam: "",
        assignedToUser: "",
        assetType: "",
        markAs: "",
        condition: "",
        itemValue: "",
        remarks: "",
        purchaseDate: "",
        itemImage: null, // State to hold the uploaded image file (File object)
    }
    console.log('inventoryItem :>> ', inventoryItem);
    const [formData, setFormData] = useState(inventoryItem?._id ? inventoryItem.data : initialState);

    const [validated, setValidated] = useState(false);
    const [loading, setLoading] = useState(false); // New loading state for submit button
    const [statuses, setStatuses] = useState([]);
    const [sponsors, setSponsors] = useState([]);
    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);
    const [assetTypes, setAssetTypes] = useState([]);
    const [markAsOptions, setMarkAsOptions] = useState([]);
    const [conditions, setConditions] = useState([]);

    // Dummy data for dropdowns
    useEffect(() => {
        setStatuses([{ id: "Available", name: "Available" }, { id: "Assigned", name: "Assigned" }, { id: "Demaged", name: "Demaged" }, { id: "Aduit Pending", name: "Aduit Pending" }]);
        setSponsors([{ id: "sponsor1", name: "Sponsor A" }, { id: "sponsor2", name: "Sponsor B" }]);
        setTeams([{ id: "teamA", name: "Team A" }, { id: "teamB", name: "Team B" }]);
        setUsers([{ id: "user1", name: "User 1" }, { id: "user2", name: "User 2" }]);
        setAssetTypes([{ id: "Practice Equipment", name: "Practice Equipment" }, { id: "office", name: "Office" }, { id: "ground Equipment", name: "Ground Equipment" }]);
        setMarkAsOptions([{ id: "Need Repair", name: "Need Repair" }, { id: "new", name: "New" }, { id: "used", name: "Used" }]);
        setConditions([{ id: "excellent", name: "Excellent" }, { id: "good", name: "Good" }]);
    }, []);

    const onChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Callback for when files are dropped
    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            setFormData(prevData => ({
                ...prevData,
                itemImage: file, // Store the file object in state
            }));
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.png', '.jpg']
        },
        multiple: false
    });

    // Function to clear the selected image
    const handleClearImage = (e) => {
        e.stopPropagation(); // Prevent triggering the dropzone click event
        setFormData(prevData => ({
            ...prevData,
            itemImage: null, // Clear the image file from state
            imageUrl: null, // Clear the image file from state
        }));
    };

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        event.preventDefault();

        if (form.checkValidity() === false) {
            event.stopPropagation();
            setValidated(true); // Set validated to true to show feedback
            return; // Stop submission if form is not valid
        }

        setLoading(true); // Set loading state to true
        setValidated(true); // Set validated to true to show feedback

        try {
            // Create a single FormData object for both text fields and the file
            const finalFormData = new FormData();

            // Append all text fields from formData
            for (const key in formData) {
                if (key !== 'itemImage' && formData[key] !== null) { // Exclude itemImage file for now, will add separately
                    finalFormData.append(key, formData[key]);
                }
            }

            // Append the item image if it exists
            if (formData.itemImage) {
                // 'itemImage' here should be the field name your backend expects for the file
                finalFormData.append('image', formData.itemImage);
            }

            // Log FormData contents (for debugging - note: FormData.entries() might not show values directly in console)
            // for (let pair of finalFormData.entries()) {
            //   console.log(pair[0]+ ': ' + pair[1]);
            // }
            console.log("Submitting form data including image...");

            const result = await apiCall('/api/club/inventory', {
                method: 'POST',
                body: finalFormData, // Send the FormData object directly
                headers: {
                    // IMPORTANT: Do NOT set 'Content-Type': 'multipart/form-data' here.
                    // The browser will automatically set it correctly when you send a FormData object.
                },
            });

            console.log('Success:', result);
            navigate('/apps/inventory/list');
        } catch (error) {
            console.log('Error submitting:', error);
            alert(error.message || 'Submission failed');
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Inventory</h2>
            {/* <InventoryListToolBar /> */}

            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <h4 className="mb-4">Add New Item</h4>
                            <Row className="g-3 mb-4">
                                <Col sm={3} className="d-flex flex-column justify-content-center align-items-center">
                                    {/* Dropzone Area */}
                                    <div
                                        {...getRootProps()}
                                        className={`border border-dashed rounded-3 p-4 d-flex flex-column justify-content-center align-items-center position-relative ${isDragActive ? 'border-primary' : ''}`}
                                        style={{ minHeight: '150px', width: "100%", maxWidth: "200px", background: "#E4EAF0", color: "#B2C3D3", cursor: 'pointer' }}
                                    >
                                        <input {...getInputProps()} />
                                        {formData?.itemImage ||  formData?.imageUrl? (
                                            <>
                                                <img
                                                    src={formData.itemImage?URL.createObjectURL(formData.itemImage):formData?.imageUrl}
                                                    alt="Item Preview"
                                                    style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'contain' }}
                                                />
                                                <span className="text-muted fs-9 mt-2 text-center">{formData?.itemImage?.name}</span>
                                                {/* Remove button/icon */}
                                                <Button
                                                    variant="light"
                                                    className="btn-close-img position-absolute top-0 end-0 m-2 p-1 rounded-circle"
                                                    onClick={handleClearImage}
                                                    aria-label="Remove image"
                                                >
                                                    <UilTimesCircle size={20} className="text-danger" />
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <UilUpload size={40} />
                                                <span className="fw-bold text-uppercase text-center fs-9 mt-2">
                                                    Drop file here or <a href="#!" className="text-decoration-underline" onClick={(e) => e.preventDefault()}>upload your logo</a>
                                                </span>
                                                <span className="text-muted fs-11 mt-1">Recommended size: 200 x 200 px</span>
                                            </>
                                        )}
                                    </div>
                                </Col>
                                <Col sm={9}>
                                    <Row className="g-3">
                                        <Col xs={12}>
                                            <Form.Group controlId="itemName">
                                                <Form.Control
                                                    type="text"
                                                    name="itemName"
                                                    placeholder="Item Name"
                                                    value={formData.itemName}
                                                    onChange={onChange}
                                                    required
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    Item Name is required.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col xs={12}>
                                            <Form.Group controlId="itemCategory">
                                                <Form.Select
                                                    name="status"
                                                    value={formData.status}
                                                    onChange={onChange}
                                                    required
                                                >
                                                    <option value="">Select Status</option>
                                                    {statuses.map((cat) => (
                                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                    ))}
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    Please select an item category.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col xs={12}>
                                            <Form.Group controlId="sponsoredBy">
                                                <Form.Select
                                                    name="sponsoredBy"
                                                    value={formData.sponsoredBy}
                                                    onChange={onChange}
                                                    required
                                                >
                                                    <option value="">Sponsored by</option>
                                                    {sponsors.map((sponsor) => (
                                                        <option key={sponsor.id} value={sponsor.id}>{sponsor.name}</option>
                                                    ))}
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    Please select a sponsor.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="teamAssign">
                                        <Form.Select
                                            name="assignedToTeam"
                                            value={formData.assignedToTeam}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Team Assign</option>
                                            {teams.map((team) => (
                                                <option key={team.id} value={team.id}>{team.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please assign a team.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group controlId="userAssign">
                                        <Form.Select
                                            name="assignedToUser"
                                            value={formData.assignedToUser}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">User Assign</option>
                                            {users.map((user) => (
                                                <option key={user.id} value={user.id}>{user.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please assign a user.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="assetType">
                                        <Form.Select
                                            name="assetType"
                                            value={formData.assetType}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Select Asset Type</option>
                                            {assetTypes.map((type) => (
                                                <option key={type.id} value={type.id}>{type.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select an asset type.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group controlId="markAs">
                                        <Form.Select
                                            name="markAs"
                                            value={formData.markAs}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Mark As</option>
                                            {markAsOptions.map((option) => (
                                                <option key={option.id} value={option.id}>{option.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select a 'Mark As' option.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col xs={6} className="d-flex justify-content-start">
                                    <a href="#!" className="text-primary text-decoration-underline me-3">
                                        <UilPlusCircle size={20} className="me-1" /> Add New Asset type
                                    </a>
                                </Col>
                                <Col xs={6} className="d-flex justify-content-start">
                                    <a href="#!" className="text-primary text-decoration-underline">
                                        <UilPlusCircle size={20} className="me-1" /> Add New
                                    </a>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="condition">
                                        {/* <Form.Control
                                            type="text"
                                            name="condition"
                                            placeholder="Condition"
                                            value={formData.condition}
                                            onChange={onChange}
                                            required
                                        /> */}
                                        <Form.Select
                                            name="condition"
                                            placeholder="Condition"
                                            value={formData.condition}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Select Condition</option>
                                            {conditions.map((user) => (
                                                <option key={user.id} value={user.id}>{user.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Condition is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={6}>
                                    <Form.Group controlId="itemValue" className="position-relative">
                                        <span className="position-absolute top-50 start-0 translate-middle-y ms-3 text-600 ml-3">£</span>
                                        <Form.Control
                                            type="text"
                                            name="itemValue"
                                            placeholder="Item Value"
                                            value={formData.itemValue}
                                            onChange={onChange}
                                            required
                                            className="ps-4"
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Item Value is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col xs={12}>
                                    <a href="#!" className="text-primary text-decoration-underline">
                                        <UilPlusCircle size={20} className="me-1" /> Add New Condition
                                    </a>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col sm={6}>
                                    <Form.Group controlId="itemValue" className="position-relative">
                                        <Form.Control
                                            type="date"
                                            name="purchaseDate"
                                            placeholder="Select Purchase Date "
                                            value={formData.purchaseDate}
                                            onChange={onChange}
                                            required
                                            className="ps-4"
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Item Value is required.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-5" controlId="remarks">
                                <Form.Control
                                    as="textarea"
                                    name="remarks"
                                    placeholder="Remarks"
                                    value={formData.remarks}
                                    onChange={onChange}
                                    rows={3}
                                    required
                                />
                                <Form.Control.Feedback type="invalid">
                                    Remarks are required.
                                </Form.Control.Feedback>
                            </Form.Group>

                            <div className="d-flex justify-content-end mt-5">
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={loading}>
                                    {inventoryItem?._id ? loading ? 'Editing...' : 'Edit' : loading ? 'Adding...' : 'Add' }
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
                            <h5 className="mb-0 text-primary fw-bold">Tips adding Item</h5>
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

export default AddInventory;