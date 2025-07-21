import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col, ListGroup, InputGroup } from "react-bootstrap";
import { UilPlusCircle, UilUpload, UilTimesCircle, UilTrashAlt } from '@iconscout/react-unicons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import { useDropzone } from 'react-dropzone';
import ManageDropdownOptionsModal from "./manageOptions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLightbulb
} from '@fortawesome/free-solid-svg-icons';

const AddInventory = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { inventoryItem } = location.state || {};
    const initialState = {
        itemName: "",
        quantity: 1, // New field: Quantity
        condition: "",
        status: "",
        assetType: "",
        group: "", // Renamed from markAs
        category: "",
        loanOption: "",
        sponsoredItem: false, // New field for the checkbox
        sponsorName: "",
        sponsorObligation: "",
        receiptConfirmationRequired: false,
        signatureRequired: false,
        itemValue: "",
        serialNumber: "",
        productNumber: "",
        color: "",
        purchaseDate: "",
        remarks: "",
        itemImage: null,
        playerJerseyKits: {
            useQuantity: false,
            quantityValue: '',
            useNumRange: false,
            rangeFrom: '',
            rangeTo: '',
            includeShirt: false,
            includeShort: false,
            includeSleeve: false,
            generated: [] // Will hold the kits like [{ kitNumber: 1, includes: ['Shirt', 'Short'] }]
        },
        goalkeeperKits: [{ id: Date.now() + 1, kitNumber: '', jerseyColor: '', shortColour: '', socksColour: '' }],
    };

    const [formData, setFormData] = useState(inventoryItem?._id ? inventoryItem.data : initialState);
    const [validated, setValidated] = useState(false);
    const [loading, setLoading] = useState(false);

    // State for dropdown options
    const [conditions, setConditions] = useState([]);
    const [statuses, setStatuses] = useState([]);
    const [assetTypes, setAssetTypes] = useState([]);
    const [groups, setGroups] = useState([]); // Renamed from markAsOptions
    const [categories, setCategories] = useState([]);
    const [loanOptions, setLoanOptions] = useState([]);
    const [subItemTypes, setSubItemTypes] = useState([]);

    // State for modal visibility
    const [showAssetTypeModal, setShowAssetTypeModal] = useState(false);
    const [showGroupModal, setShowGroupModal] = useState(false); // Renamed from showMarkAsModal
    const [showConditionModal, setShowConditionModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);

    useEffect(() => {
        setConditions([{ id: "excellent", name: "Excellent" }, { id: "good", name: "Good" }]);
        setStatuses([{ id: "Available", name: "Available" }, { id: "Assigned", name: "Assigned" }, { id: "Demaged", name: "Demaged" }, { id: "Aduit Pending", name: "Aduit Pending" }]);
        setAssetTypes([{ id: "Practice Equipment", name: "Practice Equipment" }, { id: "office", name: "Office" }, { id: "ground Equipment", name: "Ground Equipment" }]);
        setGroups([{ id: "Group", name: "Group" }, { id: "Set", name: "Set" }, { id: "Individual", name: "Individual" }]); // Renamed from markAsOptions
        setCategories([{ id: "electronics", name: "Electronics" }, { id: "furniture", name: "Furniture" }, { id: "sports-equipment", name: "Sports Equipment" }]);
        setLoanOptions([{ id: "Loan", name: "Loan" }, { id: "Loan with ownership option", name: "Loan with ownership option" }, { id: "Not applicable", name: "Not applicable" }]);
        setSubItemTypes([{ id: 1, name: 'Goalkeeper Jersey Kit' }, { id: 2, name: 'Football' }, { id: 3, name: 'Cones' },]);
    }, []);

    const onChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];
            setFormData(prevData => ({
                ...prevData,
                itemImage: file,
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

    const handleClearImage = (e) => {
        e.stopPropagation();
        setFormData(prevData => ({
            ...prevData,
            itemImage: null,
            imageUrl: null,
        }));
    };

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        event.preventDefault();


        if (form.checkValidity() === false) {
            event.stopPropagation();
            setValidated(true);
            return;
        }

        if (!formData.itemImage && !formData.imageUrl) {
            setValidated(true); // This will trigger Bootstrap's validation feedback
            alert("Please upload an item image."); // Or display a more integrated error message
            return;
        }

        setLoading(true);
        setValidated(true);

        try {
            const finalFormData = new FormData();

            for (const key in formData) {
                if (key !== 'itemImage' && formData[key] !== null) {
                    if (typeof formData[key] === 'object' && !(formData[key] instanceof File) && !(formData[key] instanceof Blob)) {
                        // If it's a plain object (your JSON data), stringify it
                        finalFormData.append(key, JSON.stringify(formData[key]));
                    } else {
                        // Otherwise, append as-is (for strings, numbers, etc.)
                        finalFormData.append(key, formData[key]);
                    }
                }
            }

            if (formData.itemImage) {
                finalFormData.append('image', formData.itemImage);
            }

            console.log("Submitting form data including image...");
            const result = await apiCall(`/api/club/inventory${inventoryItem?._id ? "/" + inventoryItem._id : ''}`, {
                // method: 'POST',
                method: inventoryItem?._id ? 'PUT' : 'POST',
                body: finalFormData,
                headers: {
                    // Browser automatically sets Content-Type for FormData
                },
            });

            console.log('Success:', result);
            navigate('/apps/inventory/list');
        } catch (error) {
            console.log('Error submitting:', error);
            alert(error.message || 'Submission failed');
        } finally {
            setLoading(false);
        }
    };



    // // --- Sub Items Handlers ---
    // const handleAddSubItem = () => {
    //     setFormData((prevData) => ({
    //         ...prevData,
    //         subItems: [
    //             ...prevData.subItems,
    //             { id: Date.now(), type: '', qty: '', color: '' }, // Add a unique ID for key prop
    //         ],
    //     }));
    // };

    // const handleSubItemChange = (index, e) => {
    //     const { name, value } = e.target;
    //     const updatedSubItems = formData.subItems.map((item, i) =>
    //         i === index ? { ...item, [name]: value } : item
    //     );
    //     setFormData((prevData) => ({
    //         ...prevData,
    //         subItems: updatedSubItems,
    //     }));
    // };

    // const handleRemoveSubItem = (id) => {
    //     setFormData((prevData) => ({
    //         ...prevData,
    //         subItems: prevData.subItems.filter((item) => item.id !== id),
    //     }));
    // };

    // --- Goalkeeper Jersey Kit Handlers ---
    const handleAddKitSet = () => {
        setFormData((prevData) => ({
            ...prevData,
            goalkeeperKits: [
                ...prevData.goalkeeperKits,
                { id: Date.now(), kitNumber: '', jerseyColor: '', shortColour: '', socksColour: '' }, // Add a unique ID
            ],
        }));
    };

    const handleKitSetChange = (index, e) => {
        const { name, value } = e.target;
        const updatedKits = formData.goalkeeperKits.map((kit, i) =>
            i === index ? { ...kit, [name]: value } : kit
        );
        setFormData((prevData) => ({
            ...prevData,
            goalkeeperKits: updatedKits,
        }));
    };

    const handleRemoveKitSet = (id) => {
        setFormData((prevData) => ({
            ...prevData,
            goalkeeperKits: prevData.goalkeeperKits.filter((kit) => kit.id !== id),
        }));
    };


    const handleCheckboxChange = (index, field, value) => {
        const newSubItems = [...formData.subItems];
        newSubItems[index][field] = value;
        setFormData({ ...formData, subItems: newSubItems });
    };

    const handleInputChange = (index, field, value) => {
        const newSubItems = [...formData.subItems];
        newSubItems[index][field] = value;
        setFormData({ ...formData, subItems: newSubItems });
    };
    const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

    useEffect(() => {
        const {
            useQuantity,
            quantityValue,
            useNumRange,
            rangeFrom,
            rangeTo,
            includeShirt,
            includeShort,
            includeSleeve,
            shirtColor,
            shortColor,
            sleeveColor,
            generated: currentGenerated = []
        } = formData.playerJerseyKits;

        let kits = [];

        const includedItems = [];
        if (includeShirt) includedItems.push('Shirt');
        if (includeShort) includedItems.push('Short');
        if (includeSleeve) includedItems.push('Sleeve');

        if (useQuantity && Number(quantityValue) > 0) {
            const quantity = parseInt(quantityValue, 10);
            kits = Array.from({ length: quantity }, (_, i) => {
                const existing = currentGenerated.find(k => k.kitNumber === i + 1);
                return {
                    kitNumber: i + 1,
                    includes: includedItems,
                    sizes: existing?.sizes || {},
                    conditions: existing?.conditions || {},
                    colors: existing?.colors || {
                        shirt: includeShirt ? shirtColor || '' : '',
                        short: includeShort ? shortColor || '' : '',
                        sleeve: includeSleeve ? sleeveColor || '' : ''
                    }
                };
            });
        }

        if (useNumRange && Number(rangeFrom) <= Number(rangeTo)) {
            const from = parseInt(rangeFrom, 10);
            const to = parseInt(rangeTo, 10);
            kits = Array.from({ length: to - from + 1 }, (_, i) => {
                const kitNumber = from + i;
                const existing = currentGenerated.find(k => k.kitNumber === kitNumber);
                return {
                    kitNumber,
                    includes: includedItems,
                    sizes: existing?.sizes || {},
                    conditions: existing?.conditions || {},
                    colors: existing?.colors || {
                        shirt: includeShirt ? shirtColor || '' : '',
                        short: includeShort ? shortColor || '' : '',
                        sleeve: includeSleeve ? sleeveColor || '' : ''
                    }
                };
            });
        }

        const prevKitsString = JSON.stringify(currentGenerated);
        const nextKitsString = JSON.stringify(kits);

        if (prevKitsString !== nextKitsString) {
            setFormData(prev => ({
                ...prev,
                playerJerseyKits: {
                    ...prev.playerJerseyKits,
                    generated: kits
                }
            }));
        }
    }, [
        formData.playerJerseyKits.useQuantity,
        formData.playerJerseyKits.quantityValue,
        formData.playerJerseyKits.useNumRange,
        formData.playerJerseyKits.rangeFrom,
        formData.playerJerseyKits.rangeTo,
        formData.playerJerseyKits.includeShirt,
        formData.playerJerseyKits.includeShort,
        formData.playerJerseyKits.includeSleeve,
        formData.playerJerseyKits.shirtColor,
        formData.playerJerseyKits.shortColor,
        formData.playerJerseyKits.sleeveColor
    ]);




    return (
        <div className="mb-9">
            <h2 className="mb-4">Add New Item</h2> {/* Changed title */}

            <Row>
                <Col lg={8} xxl={8}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="g-3 mb-4">
                                <Col sm={3} className="d-flex flex-column justify-content-center align-items-center">
                                    <div
                                        {...getRootProps()}
                                        className={`border border-dashed rounded-3 p-4 d-flex flex-column justify-content-center align-items-center position-relative ${isDragActive ? 'border-primary' : ''}`}
                                        style={{ minHeight: '150px', width: "100%", maxWidth: "200px", background: "#E4EAF0", color: "#B2C3D3", cursor: 'pointer' }}
                                    >
                                        <input {...getInputProps()} />
                                        {formData?.itemImage || formData?.imageUrl ? (
                                            <>
                                                <img
                                                    src={formData.itemImage ? URL.createObjectURL(formData.itemImage) : formData?.imageUrl}
                                                    alt="Item Preview"
                                                    style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'contain' }}
                                                />
                                                <span className="text-muted fs-9 mt-2 text-center">{formData?.itemImage?.name || 'Uploaded Image'}</span>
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
                                        <Col xs={formData.group == "Group" ? 9 : 12}> {/* Adjusted column size */}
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
                                        {formData.group == "Group" && (
                                            <Col xs={3}> {/* New column for Quantity */}
                                                <Form.Group controlId="quantity">
                                                    <Form.Control
                                                        type="number"
                                                        name="quantity"
                                                        placeholder="QTY"
                                                        value={formData.quantity}
                                                        onChange={onChange}
                                                        required={formData.group == "Group" ? true : false}
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Quantity is required.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                        )
                                        }

                                        <Col xs={12}>
                                            <Form.Group controlId="condition">
                                                <Form.Select
                                                    name="condition"
                                                    value={formData.condition}
                                                    onChange={onChange}
                                                    required
                                                >
                                                    <option value="">Condition</option> {/* Changed placeholder */}
                                                    {conditions.map((condition) => (
                                                        <option key={condition.id} value={condition.id}>{condition.name}</option>
                                                    ))}
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    Please select a condition.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col xs={12}>
                                            <Form.Group controlId="status">
                                                <Form.Select
                                                    name="status"
                                                    value={formData.status}
                                                    onChange={onChange}
                                                    required
                                                >
                                                    <option value="">Status</option> {/* Changed placeholder */}
                                                    {statuses.map((s) => (
                                                        <option key={s.id} value={s.id}>{s.name}</option>
                                                    ))}
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    Please select a status.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>

                                    </Row>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col md={6}>
                                    <Form.Group controlId="group" >
                                        <InputGroup>
                                            <Form.Select
                                                name="group"
                                                value={formData.group}
                                                onChange={(e) => {
                                                    const newGroup = e.target.value;

                                                    setFormData((prev) => ({
                                                        ...prev,
                                                        group: newGroup,
                                                        goalkeeperKits: [{ id: Date.now() + 1, kitNumber: '', jerseyColor: '', shortColour: '', socksColour: '' }],
                                                        playerJerseyKits: {
                                                            useQuantity: false,
                                                            quantityValue: '',
                                                            useNumRange: false,
                                                            rangeFrom: '',
                                                            rangeTo: '',
                                                            includeShirt: false,
                                                            includeShort: false,
                                                            includeSleeve: false,
                                                            generated: []
                                                        }
                                                    }));

                                                    // onChange(e); // If this updates validation or other logic
                                                }}
                                                required
                                            >
                                                <option value="">Select Group</option>
                                                {groups.map((option) => (
                                                    <option key={option.id} value={option.id}>{option.name}</option>
                                                ))}
                                            </Form.Select>
                                            <Form.Control.Feedback type="invalid">
                                                Please select a Group option.
                                            </Form.Control.Feedback>
                                        </InputGroup>
                                        {/* This div creates a new row and aligns the button to the right */}
                                        <div className="d-flex justify-content-end mt-2">
                                            <Button
                                                variant="link"
                                                className="p-0 text-decoration-none" // Removed 'w-10' as it's not a standard Bootstrap class and might cause issues
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setShowGroupModal(true);
                                                }}
                                            >
                                                <UilPlusCircle size={20} /> Add New
                                            </Button>
                                        </div>
                                    </Form.Group>
                                </Col>

                                <Col xs={6}>
                                    <Form.Group controlId="assetType" > {/* Added margin-bottom for spacing */}
                                        <InputGroup>
                                            <Form.Select
                                                name="assetType"
                                                value={formData.assetType}
                                                onChange={onChange}
                                                required
                                            >
                                                <option value="">Select Asset Type</option> {/* Changed placeholder */}
                                                {assetTypes.map((type) => (
                                                    <option key={type.id} value={type.id}>{type.name}</option>
                                                ))}
                                            </Form.Select>
                                            <Form.Control.Feedback type="invalid">
                                                Please select an asset type.
                                            </Form.Control.Feedback>
                                        </InputGroup>
                                        {/* This div creates a new row and aligns the button to the right */}
                                        <div className="d-flex justify-content-end mt-2"> {/* Added top margin */}
                                            <Button variant="link"
                                                className="p-0 text-decoration-none" onClick={(e) => {
                                                    e.preventDefault();
                                                    setShowAssetTypeModal(true);
                                                }}>
                                                <UilPlusCircle size={20} /> Add New Asset Type
                                            </Button>
                                        </div>
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group controlId="category" > {/* Added margin-bottom for spacing */}
                                        <InputGroup>
                                            <Form.Select
                                                name="category"
                                                value={formData.category}
                                                onChange={onChange}
                                                required
                                            >
                                                <option value="">Select Category</option> {/* Changed placeholder */}
                                                {categories.map((cat) => (
                                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                ))}
                                            </Form.Select>
                                            <Form.Control.Feedback type="invalid">
                                                Please select a category.
                                            </Form.Control.Feedback>
                                        </InputGroup>
                                        {/* This div creates a new row and aligns the button to the right */}
                                        <div className="d-flex justify-content-end mt-2"> {/* Added top margin */}
                                            <Button variant="link"
                                                className="p-0 text-decoration-none" onClick={(e) => {
                                                    e.preventDefault();
                                                    setShowCategoryModal(true);
                                                }}>
                                                <UilPlusCircle size={20} /> Add New
                                            </Button>
                                        </div>
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group controlId="loanOption">
                                        <Form.Select
                                            name="loanOption"
                                            value={formData.loanOption}
                                            onChange={onChange}
                                            required
                                        >
                                            <option value="">Select Loan Type</option> {/* Changed placeholder */}
                                            {loanOptions.map((option) => (
                                                <option key={option.id} value={option.id}>{option.name}</option>
                                            ))}
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select a loan option.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* Sponsored Item Section */}
                                <Col xs={12}>
                                    <Form.Group controlId="sponsoredItem" className="mb-3">
                                        <Form.Check
                                            type="checkbox"
                                            name="sponsoredItem"
                                            label="Sponsored Item"
                                            checked={formData.sponsoredItem}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>

                                {formData.sponsoredItem && (
                                    <>
                                        <Col md={6}>
                                            <Form.Group controlId="sponsorName">
                                                <Form.Control
                                                    type="text"
                                                    name="sponsorName"
                                                    placeholder="Sponsor Name"
                                                    value={formData.sponsorName}
                                                    onChange={onChange}
                                                    required={formData.sponsoredItem}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    Sponsor Name is required for sponsored items.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="sponsorObligation">
                                                <Form.Control
                                                    type="text"
                                                    name="sponsorObligation"
                                                    placeholder="Sponsor Obligation"
                                                    value={formData.sponsorObligation}
                                                    onChange={onChange}
                                                    required={formData.sponsoredItem}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    Sponsor Obligation is required for sponsored items.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                    </>
                                )}

                                {/* Assignment Requirement Section */}
                                <Col xs={12}>
                                    <h5 className="mb-3 mt-4">Assignment Requirement</h5>
                                    <Row>
                                        <Col md={6}>
                                            <Form.Group controlId="receiptConfirmationRequired">
                                                <Form.Check
                                                    type="checkbox"
                                                    name="receiptConfirmationRequired"
                                                    label="Confirmation Required"
                                                    checked={formData.receiptConfirmationRequired}
                                                    onChange={onChange}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="signatureRequired">
                                                <Form.Check
                                                    type="checkbox"
                                                    name="signatureRequired"
                                                    label="Signature Required"
                                                    checked={formData.signatureRequired}
                                                    onChange={onChange}
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                </Col>

                                {/* CHF, Serial No, Product No, Color, Purchase Date */}
                                <Col md={6}>
                                    <Form.Group controlId="itemValue">
                                        <InputGroup>
                                            <InputGroup.Text>CHF</InputGroup.Text>
                                            <Form.Control
                                                type="number"
                                                name="itemValue"
                                                placeholder="Item Value"
                                                value={formData.itemValue}
                                                onChange={onChange}
                                            />
                                        </InputGroup>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group controlId="serialNumber">
                                        <Form.Control
                                            type="text"
                                            name="serialNumber"
                                            placeholder="Serial No"
                                            value={formData.serialNumber}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group controlId="productNumber">
                                        <Form.Control
                                            type="text"
                                            name="productNumber"
                                            placeholder="Product Number"
                                            value={formData.productNumber}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>

                                <Col xs={6}>
                                    <Form.Group controlId="purchaseDate">
                                        <Form.Control
                                            type="date"
                                            name="purchaseDate"
                                            placeholder="Purchase Date"
                                            value={formData.purchaseDate}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>
                                {formData.group !== "Set" && <Col md={12}>
                                    <Form.Group controlId="color">
                                        <Form.Control
                                            type="text"
                                            name="color"
                                            placeholder="Color"
                                            value={formData.color}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>}
                                <Col xs={12}>
                                    <Form.Group controlId="remarks">
                                        <Form.Control
                                            as="textarea"
                                            name="remarks"
                                            rows={3}
                                            placeholder="Remarks"
                                            value={formData.remarks}
                                            onChange={onChange}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>


                            {formData.group === "Set" && (
                                <>
                                    <div className="mb-4">
                                        <h5 className="mb-3 d-flex justify-content-between align-items-center">
                                            Player Jersey Kit
                                            {/* <div>
                                        <Button
                                            variant="link"
                                            className="p-0 text-decoration-none"
                                            onClick={handleAddSubItem}
                                        >
                                            <UilPlusCircle size={20} className="me-1" /> Add Sub Item
                                        </Button>
                                    </div> */}
                                        </h5>
                                        <ListGroup>
                                            <ListGroup.Item className="d-flex flex-column mb-2" >
                                                <div>
                                                    {/* Include Options */}
                                                    <Form.Label className="fw-semibold p-0">Includes</Form.Label>
                                                    <Form.Group>
                                                        <Form.Check
                                                            inline
                                                            label="Shirt"
                                                            type="checkbox"

                                                            checked={formData.playerJerseyKits.includeShirt}
                                                            onChange={(e) =>
                                                                setFormData((prev) => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        includeShirt: e.target.checked
                                                                    }
                                                                }))
                                                            }
                                                        />
                                                        <Form.Check
                                                            inline
                                                            label="Short"
                                                            type="checkbox"

                                                            checked={formData.playerJerseyKits.includeShort}
                                                            onChange={(e) =>
                                                                setFormData((prev) => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        includeShort: e.target.checked
                                                                    }
                                                                }))
                                                            }
                                                        />
                                                        <Form.Check
                                                            inline
                                                            label="Sleeve"
                                                            type="checkbox"

                                                            checked={formData.playerJerseyKits.includeSleeve}
                                                            onChange={(e) =>
                                                                setFormData((prev) => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        includeSleeve: e.target.checked
                                                                    }
                                                                }))
                                                            }
                                                        />
                                                    </Form.Group>
                                                    <Row className="mt-0">
                                                        {['shirt', 'short', 'sleeve'].map(item => {
                                                            const capitalized = item.charAt(0).toUpperCase() + item.slice(1);
                                                            const includeKey = `include${capitalized}`;
                                                            const colorKey = `${item}Color`;

                                                            if (!formData.playerJerseyKits[includeKey]) return null;

                                                            return (
                                                                <Col md={4} key={item}>
                                                                    <Form.Label className="fw-semibold p-0">Enter Colors</Form.Label>

                                                                    <Form.Group>
                                                                        <Form.Label>{capitalized} Color</Form.Label>
                                                                        <Form.Control
                                                                            type="text"
                                                                            placeholder={`Enter ${capitalized} Color`}
                                                                            value={formData.playerJerseyKits[colorKey] || ''}
                                                                            onChange={(e) => {
                                                                                const value = e.target.value;
                                                                                setFormData(prev => ({
                                                                                    ...prev,
                                                                                    playerJerseyKits: {
                                                                                        ...prev.playerJerseyKits,
                                                                                        [colorKey]: value
                                                                                    }
                                                                                }));
                                                                            }}
                                                                        />
                                                                    </Form.Group>
                                                                </Col>
                                                            );
                                                        })}
                                                    </Row>


                                                    <Form.Label className="fw-semibold p-0">Kit Generation Method</Form.Label>

                                                    {/* Quantity Checkbox */}
                                                    <Form.Check
                                                        type="checkbox"
                                                        label="Use Quantity"
                                                        checked={formData.playerJerseyKits.useQuantity}
                                                        onChange={(e) =>
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                playerJerseyKits: {
                                                                    ...prev.playerJerseyKits,
                                                                    useQuantity: e.target.checked,
                                                                    useNumRange: e.target.checked ? false : prev.playerJerseyKits.useNumRange,
                                                                    rangeFrom: '',
                                                                    rangeTo: ''
                                                                }
                                                            }))
                                                        }
                                                    />


                                                    {formData.playerJerseyKits.useQuantity && (
                                                        <Form.Control
                                                            type="number"
                                                            placeholder="Enter quantity"
                                                            value={formData.playerJerseyKits.quantityValue}
                                                            checked={formData.playerJerseyKits.quantityValue}
                                                            onChange={(e) =>
                                                                setFormData((prev) => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        quantityValue: e.target.value
                                                                    }
                                                                }))
                                                            }
                                                            className="mt-2"
                                                        />
                                                    )}

                                                    {/* Num-Range Checkbox */}
                                                    <Form.Check
                                                        type="checkbox"
                                                        label="Use Number Range"
                                                        checked={formData.playerJerseyKits.useNumRange}
                                                        className="mt-2"
                                                        onChange={(e) =>
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                playerJerseyKits: {
                                                                    ...prev.playerJerseyKits,
                                                                    useNumRange: e.target.checked,
                                                                    useQuantity: e.target.checked ? false : prev.playerJerseyKits.useQuantity,
                                                                    quantityValue: ''
                                                                }
                                                            }))
                                                        }
                                                    />

                                                    {formData.playerJerseyKits.useNumRange && (
                                                        <div className="d-flex gap-2 mt-2">
                                                            <Form.Control
                                                                type="number"
                                                                placeholder="From"
                                                                value={formData.playerJerseyKits.rangeFrom}
                                                                checked={formData.playerJerseyKits.rangeFrom}
                                                                onChange={(e) =>
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        playerJerseyKits: {
                                                                            ...prev.playerJerseyKits,
                                                                            rangeFrom: e.target.value
                                                                        }
                                                                    }))
                                                                }
                                                            />
                                                            <Form.Control
                                                                type="number"
                                                                placeholder="To"
                                                                value={formData.playerJerseyKits.rangeTo}
                                                                checked={formData.playerJerseyKits.rangeTo}
                                                                onChange={(e) =>
                                                                    setFormData((prev) => ({
                                                                        ...prev,
                                                                        playerJerseyKits: {
                                                                            ...prev.playerJerseyKits,
                                                                            rangeTo: e.target.value
                                                                        }
                                                                    }))
                                                                }
                                                            />
                                                        </div>
                                                    )}

                                                    {/* Size Selection Checkboxes */}
                                                    <div className="mb-3">
                                                        <Form.Check
                                                            type="checkbox"
                                                            label="One Size"
                                                            checked={formData.playerJerseyKits.oneSize || false}
                                                            onChange={(e) => {
                                                                const checked = e.target.checked;
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        oneSize: checked,
                                                                        differentSizes: checked ? false : prev.playerJerseyKits.differentSizes,
                                                                        // Reset sizes and generated if toggled
                                                                        sizes: {},
                                                                        generated: checked ? prev.playerJerseyKits.generated : prev.playerJerseyKits.generated
                                                                    }
                                                                }));
                                                            }}
                                                        />
                                                        <Form.Check
                                                            type="checkbox"
                                                            label="Different Sizes"
                                                            checked={formData.playerJerseyKits.differentSizes || false}
                                                            onChange={(e) => {
                                                                const checked = e.target.checked;
                                                                setFormData(prev => ({
                                                                    ...prev,
                                                                    playerJerseyKits: {
                                                                        ...prev.playerJerseyKits,
                                                                        differentSizes: checked,
                                                                        oneSize: checked ? false : prev.playerJerseyKits.oneSize,
                                                                        // Clear one size sizes when toggled
                                                                        sizes: {},
                                                                        // You can reset or keep generated kits as needed
                                                                        generated: prev.playerJerseyKits.generated
                                                                    }
                                                                }));
                                                            }}
                                                        />
                                                    </div>
                                                    {formData.playerJerseyKits.oneSize && (
                                                        <>
                                                            {/* One-Size: Set Size & Condition for All Kits */}
                                                            {['shirt', 'short', 'sleeve'].map(item => {
                                                                const capitalized = item.charAt(0).toUpperCase() + item.slice(1);
                                                                const includeKey = `include${capitalized}`;
                                                                if (!formData.playerJerseyKits[includeKey]) return null;

                                                                // Get first value to populate selects (they should all match)
                                                                const firstKit = formData.playerJerseyKits.generated[0] || {};
                                                                const currentSize = firstKit.sizes?.[item] || '';
                                                                const currentCondition = firstKit.conditions?.[item] || '';

                                                                return (
                                                                    <Form.Group key={item} className="mt-2">
                                                                        <Row className="align-items-center">
                                                                            <Col md={6}>
                                                                                <Form.Label>{capitalized} Size</Form.Label>
                                                                                <Form.Select
                                                                                    value={currentSize}
                                                                                    onChange={(e) => {
                                                                                        const value = e.target.value;
                                                                                        setFormData(prev => {
                                                                                            const updatedGenerated = prev.playerJerseyKits.generated.map(kit => ({
                                                                                                ...kit,
                                                                                                sizes: {
                                                                                                    ...kit.sizes,
                                                                                                    [item]: value,
                                                                                                }
                                                                                            }));
                                                                                            return {
                                                                                                ...prev,
                                                                                                playerJerseyKits: {
                                                                                                    ...prev.playerJerseyKits,
                                                                                                    generated: updatedGenerated,
                                                                                                },
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                >
                                                                                    <option value="">Select {capitalized} Size</option>
                                                                                    {sizeOptions.map(sz => (
                                                                                        <option key={sz} value={sz}>{sz}</option>
                                                                                    ))}
                                                                                </Form.Select>
                                                                            </Col>
                                                                            <Col md={6}>
                                                                                <Form.Label>{capitalized} Condition</Form.Label>
                                                                                <Form.Select
                                                                                    value={currentCondition}
                                                                                    onChange={(e) => {
                                                                                        const value = e.target.value;
                                                                                        setFormData(prev => {
                                                                                            const updatedGenerated = prev.playerJerseyKits.generated.map(kit => ({
                                                                                                ...kit,
                                                                                                conditions: {
                                                                                                    ...kit.conditions,
                                                                                                    [item]: value,
                                                                                                }
                                                                                            }));
                                                                                            return {
                                                                                                ...prev,
                                                                                                playerJerseyKits: {
                                                                                                    ...prev.playerJerseyKits,
                                                                                                    generated: updatedGenerated,
                                                                                                },
                                                                                            };
                                                                                        });
                                                                                    }}
                                                                                >
                                                                                    <option value="">Select {capitalized} Condition</option>
                                                                                    {conditions.map(cond => (
                                                                                        <option key={cond.id} value={cond.id}>{cond.name}</option>
                                                                                    ))}
                                                                                </Form.Select>
                                                                            </Col>
                                                                        </Row>
                                                                    </Form.Group>
                                                                );
                                                            })}

                                                            {/* Display Generated Kits */}
                                                            {formData.playerJerseyKits.generated.length > 0 && (
                                                                <div className="mt-4">
                                                                    <h5 className="mb-3">Generated Kits</h5>
                                                                    {formData.playerJerseyKits.generated.map((kit, kitIndex) => (
                                                                        <div key={kitIndex} className="mb-3 p-3 border rounded">
                                                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                                                <div>
                                                                                    <strong className="me-2">Kit #{kit.kitNumber}</strong>
                                                                                    {kit.includes.length > 0 && (
                                                                                        <small className="text-muted">Includes: {kit.includes.join(', ')}</small>
                                                                                    )}
                                                                                </div>
                                                                                <span className="badge bg-secondary rounded-pill">
                                                                                    {kit.includes.length} items
                                                                                </span>
                                                                            </div>

                                                                            {['shirt', 'short', 'sleeve'].map(item => {
                                                                                const capitalized = item.charAt(0).toUpperCase() + item.slice(1);
                                                                                const includeKey = `include${capitalized}`;
                                                                                if (!formData.playerJerseyKits[includeKey]) return null;

                                                                                return (
                                                                                    <Row key={item} className="align-items-center mb-2">
                                                                                        <Col md={3}>
                                                                                            <Form.Label className="mb-0 text-capitalize">{item} Size</Form.Label>
                                                                                        </Col>
                                                                                        <Col md={4}>
                                                                                            <Form.Select
                                                                                                value={kit.sizes?.[item] || ''}
                                                                                                disabled
                                                                                            >
                                                                                                <option value="">Select {capitalized} Size</option>
                                                                                                {sizeOptions.map(sz => (
                                                                                                    <option key={sz} value={sz}>{sz}</option>
                                                                                                ))}
                                                                                            </Form.Select>
                                                                                        </Col>
                                                                                        <Col md={5}>
                                                                                            <Form.Select
                                                                                                value={kit.conditions?.[item] || ''}
                                                                                                disabled
                                                                                            >
                                                                                                <option value="">Select Condition</option>
                                                                                                {conditions.map(cond => (
                                                                                                    <option key={cond.id} value={cond.id}>{cond.name}</option>
                                                                                                ))}
                                                                                            </Form.Select>
                                                                                        </Col>
                                                                                    </Row>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </>
                                                    )}


                                                    {formData.playerJerseyKits.differentSizes && formData.playerJerseyKits.generated.length > 0 && (
                                                        <div className="mt-4">
                                                            <h5>Sizes and Conditions for each Generated Kit</h5>
                                                            {formData.playerJerseyKits.generated.map((kit, kitIndex) => (
                                                                <div key={kitIndex} className="mb-3 p-3 border rounded">
                                                                    <h6>Kit #{kit.kitNumber}</h6>
                                                                    {['shirt', 'short', 'sleeve'].map(item => {
                                                                        const capitalized = item.charAt(0).toUpperCase() + item.slice(1);
                                                                        const includeKey = `include${capitalized}`;
                                                                        if (!formData.playerJerseyKits[includeKey]) return null;
                                                                        console.log('object :>> ', kit.conditions?.[item]);
                                                                        console.log('item :>> ', item);
                                                                        console.log('kit.conditions :>> ', kit);
                                                                        return (
                                                                            <Row key={item} className="align-items-center mb-2">
                                                                                <Col md={3}>
                                                                                    <Form.Label className="mb-0 text-capitalize">{item} Size</Form.Label>
                                                                                </Col>
                                                                                <Col md={4}>
                                                                                    <Form.Select
                                                                                        value={kit.sizes?.[item] || ''}
                                                                                        onChange={(e) => {
                                                                                            const value = e.target.value;
                                                                                            setFormData(prev => {
                                                                                                const updatedGenerated = [...prev.playerJerseyKits.generated];
                                                                                                updatedGenerated[kitIndex] = {
                                                                                                    ...updatedGenerated[kitIndex],
                                                                                                    sizes: {
                                                                                                        ...updatedGenerated[kitIndex].sizes,
                                                                                                        [item]: value,
                                                                                                    },
                                                                                                };
                                                                                                return {
                                                                                                    ...prev,
                                                                                                    playerJerseyKits: {
                                                                                                        ...prev.playerJerseyKits,
                                                                                                        generated: updatedGenerated,
                                                                                                    },
                                                                                                };
                                                                                            });
                                                                                        }}
                                                                                    >
                                                                                        <option value="">Select {capitalized} Size</option>
                                                                                        {sizeOptions.map(sz => (
                                                                                            <option key={sz} value={sz}>{sz}</option>
                                                                                        ))}
                                                                                    </Form.Select>
                                                                                </Col>
                                                                                <Col md={5}>
                                                                                    <Form.Select
                                                                                        value={kit.conditions?.[item] || ''}
                                                                                        onChange={(e) => {
                                                                                            const value = e.target.value;
                                                                                            setFormData(prev => {
                                                                                                const updatedGenerated = [...prev.playerJerseyKits.generated];
                                                                                                updatedGenerated[kitIndex] = {
                                                                                                    ...updatedGenerated[kitIndex],
                                                                                                    conditions: {
                                                                                                        ...updatedGenerated[kitIndex].conditions,
                                                                                                        [item]: value,
                                                                                                    },
                                                                                                };
                                                                                                return {
                                                                                                    ...prev,
                                                                                                    playerJerseyKits: {
                                                                                                        ...prev.playerJerseyKits,
                                                                                                        generated: updatedGenerated,
                                                                                                    },
                                                                                                };
                                                                                            });
                                                                                        }}
                                                                                    >
                                                                                        <option value="">Select Condition</option>
                                                                                        {conditions.map(cond => (
                                                                                            <option key={cond.id} value={cond.id}>{cond.name}</option>
                                                                                        ))}
                                                                                    </Form.Select>
                                                                                </Col>
                                                                            </Row>
                                                                        );
                                                                    })}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}





                                                </div>
                                            </ListGroup.Item>



                                        </ListGroup>
                                    </div>

                                    {/* Goalkeeper Jersey Kit Section */}
                                    <div className="mb-4">
                                        <h5 className="mb-3 d-flex justify-content-between align-items-center">
                                            Goalkeeper Jersey Kit
                                            <div>
                                                <Button
                                                    variant="link"
                                                    className="p-0 text-decoration-none"
                                                    onClick={handleAddKitSet}
                                                >
                                                    <UilPlusCircle size={20} className="me-1" /> Add GK Set
                                                </Button>
                                            </div>
                                        </h5>

                                        <ListGroup>
                                            {formData.goalkeeperKits.map((kit, index) => (
                                                <ListGroup.Item key={kit.id} className="p-3 mb-2">
                                                    <Row className="g-3 align-items-center">
                                                        <Col md={5}>
                                                            <Form.Group controlId={`kitNumber-${kit.id}`}>
                                                                <Form.Control
                                                                    type="text"
                                                                    name="kitNumber"
                                                                    placeholder="Kit Number"
                                                                    value={kit.kitNumber}
                                                                    onChange={(e) => handleKitSetChange(index, e)}
                                                                />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col md={6}>
                                                            <Form.Group controlId={`jerseyColor-${kit.id}`}>
                                                                <Form.Control
                                                                    type="text"
                                                                    name="jerseyColor"
                                                                    placeholder="Jersey Color"
                                                                    value={kit.jerseyColor}
                                                                    onChange={(e) => handleKitSetChange(index, e)}
                                                                />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col md={5}>
                                                            <Form.Group controlId={`shortColour-${kit.id}`}>
                                                                <Form.Control
                                                                    type="text"
                                                                    name="shortColour"
                                                                    placeholder="Short Colour"
                                                                    value={kit.shortColour}
                                                                    onChange={(e) => handleKitSetChange(index, e)}
                                                                />
                                                            </Form.Group>
                                                        </Col>
                                                        <Col md={6}>
                                                            <Form.Group controlId={`socksColour-${kit.id}`}>
                                                                <Form.Control
                                                                    type="text"
                                                                    name="socksColour"
                                                                    placeholder="Socks Colour"
                                                                    value={kit.socksColour}
                                                                    onChange={(e) => handleKitSetChange(index, e)}
                                                                />
                                                            </Form.Group>
                                                        </Col>

                                                        {/* Size - changed to Select */}
                                                        <Col md={5}>
                                                            <Form.Group controlId={`size-${kit.id}`}>
                                                                {/* <Form.Label>Size</Form.Label> */}
                                                                <Form.Select
                                                                    value={kit.sizes || ''}
                                                                    onChange={(e) => {
                                                                        const newGoalkeeperKits = [...formData.goalkeeperKits];
                                                                        newGoalkeeperKits[index] = {
                                                                            ...newGoalkeeperKits[index],
                                                                            sizes: e.target.value,
                                                                        };
                                                                        setFormData(prev => ({
                                                                            ...prev,
                                                                            goalkeeperKits: newGoalkeeperKits,
                                                                        }));
                                                                    }}
                                                                >
                                                                    <option value="">Select Size</option>
                                                                    {sizeOptions.map(sz => (
                                                                        <option key={sz} value={sz}>{sz}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            </Form.Group>
                                                        </Col>

                                                        {/* Condition - remains Select */}
                                                        <Col md={6}>
                                                            <Form.Group controlId={`condition-${kit.id}`}>
                                                                {/* <Form.Label>Condition</Form.Label> */}
                                                                <Form.Select
                                                                    value={kit.conditions || ''}
                                                                    onChange={(e) => {
                                                                        const newGoalkeeperKits = [...formData.goalkeeperKits];
                                                                        newGoalkeeperKits[index] = {
                                                                            ...newGoalkeeperKits[index],
                                                                            conditions: e.target.value,
                                                                        };
                                                                        setFormData(prev => ({
                                                                            ...prev,
                                                                            goalkeeperKits: newGoalkeeperKits,
                                                                        }));
                                                                    }}
                                                                >
                                                                    <option value="">Select Condition</option>
                                                                    {conditions.map(cond => (
                                                                        <option key={cond.id} value={cond.id}>
                                                                            {cond.name}
                                                                        </option>
                                                                    ))}
                                                                </Form.Select>
                                                            </Form.Group>
                                                        </Col>

                                                        <Col md={1} className="d-flex justify-content-end">
                                                            <Button
                                                                variant="link"
                                                                className="p-0 text-danger"
                                                                onClick={() => handleRemoveKitSet(kit.id)}
                                                                disabled={formData.goalkeeperKits.length === 1}
                                                            >
                                                                <UilTrashAlt size={20} />
                                                            </Button>
                                                        </Col>
                                                    </Row>
                                                </ListGroup.Item>
                                            ))}
                                        </ListGroup>


                                    </div>
                                </>
                            )}






                            <div className="d-flex justify-content-end mt-4">
                                <Button variant="primary" type="submit" disabled={loading}>
                                    {loading ? 'Adding...' : 'Add'} {/* Changed button text */}
                                </Button>
                            </div>
                        </div>
                    </Form>
                </Col>
                <Col lg={4} xxl={4}>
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
            </Row >
            {/* Reusable Modals */}
            < ManageDropdownOptionsModal
                show={showAssetTypeModal}
                handleClose={() => setShowAssetTypeModal(false)}
                title="Manage Asset Types"
                itemTypeName="Asset Type"
                existingItems={assetTypes}
                existingItemsSetter={setAssetTypes}
                formData={formData}
                setFormData={setFormData}
                formDataKey="assetType"
            />

            <ManageDropdownOptionsModal
                show={showGroupModal}
                handleClose={() => setShowGroupModal(false)}
                title="Manage Groups"
                itemTypeName="Group"
                existingItems={groups}
                existingItemsSetter={setGroups}
                formData={formData}
                setFormData={setFormData}
                formDataKey="group"
            />

            <ManageDropdownOptionsModal
                show={showConditionModal}
                handleClose={() => setShowConditionModal(false)}
                title="Manage Conditions"
                itemTypeName="Condition"
                existingItems={conditions}
                existingItemsSetter={setConditions}
                formData={formData}
                setFormData={setFormData}
                formDataKey="condition"
            />

            <ManageDropdownOptionsModal
                show={showCategoryModal}
                handleClose={() => setShowCategoryModal(false)}
                title="Manage Categories"
                itemTypeName="Category"
                existingItems={categories}
                existingItemsSetter={setCategories}
                formData={formData}
                setFormData={setFormData}
                formDataKey="category"
            />

        </div >
    );
};

export default AddInventory;