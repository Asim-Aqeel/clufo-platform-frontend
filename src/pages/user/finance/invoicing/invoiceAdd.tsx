import Button from "components/base/Button";
import { useCallback, useEffect, useState } from "react";
import { Form, Row, Col, FormCheck, Table } from "react-bootstrap";
import { UilPlusCircle, UilTrash } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import GenericFormLoader from "components/base/GenericFormLoader";
import QuillEditor from "components/base/QuilEditor";


interface FormData {
    clientName: string;
    invoiceNo: string;
    invoiceDate: string;
    dueDate: string;
    status: string;
    isRecurring: boolean;
    recuringCycle: string;
    lineItems: any;
    discountType: string;
    discount: string
}

type LineItem = {
    product: string;
    quantity: string;
    unitPrice: string;
    taxRate: string;
};

type LineItemField = keyof LineItem;

const InvoiceAdd = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state;
    const viewOnly = location.state?.viewOnly;
    const _id = location.state?._id;
    const [validated, setValidated] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        clientName: "",
        invoiceNo: "",
        invoiceDate: "",
        dueDate: "",
        status: "",
        isRecurring: false,
        recuringCycle: "",
        lineItems: [],
        discountType: "",
        discount: ""
    });
    const [loading, setLoading] = useState(false);
    const [showLineItems, setShowLineItems] = useState(false);
    const [lineItems, setLineItems] = useState<LineItem[]>([]);

    useEffect(() => {
        if (editData) {
            setLineItems(editData.lineItems)
            editData.lineItems.length > 0 ? setShowLineItems(true) : ""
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
                formData.lineItems = lineItems
                if (editData) {
                    await updateInvoice(formData)
                } else {
                    await createInvoice(formData)
                }
            } catch (error: any) {
                toast.error(`Error: ${error.message || 'Something went wrong'}`);
            }
        }

        setValidated(true);
        setLoading(false)
    };

    const createInvoice = async (data: any) => {
        try {
            const result = await apiCall('/api/club/invoice', {
                method: 'POST',
                body: data
            });
            if (!result.data.message) {
                navigate('/finance/invoice-list');
            }
        } catch (error: any) {
            toast.error(`Error: ${error.message || 'Something went wrong'}`);
        }
    }

    const updateInvoice = async (data: any) => {
        try {
            const result = await apiCall(`/api/club/invoice/${_id}`, {
                method: 'PUT',
                body: data
            });
            if (!result.data.message) {
                navigate('/finance/invoice-list');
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

    const handleAddNewService = () => {
        setLineItems([
            ...lineItems,
            { product: '', quantity: "", unitPrice: "", taxRate: "" },
        ]);
    };

    const handleRemoveService = (index: any) => {
        const updated = [...lineItems];
        updated.splice(index, 1);
        setLineItems(updated);
    };

    // For simplicity, only handle input changes for product name as example
    const handleInputChange = (index: number, field: LineItemField, value: string | number) => {
        const updated = [...lineItems];
        updated[index][field] = value as never; // cast because TS expects strict types
        setLineItems(updated);
    };

    const calculateSubTotal = () => {
        return lineItems.reduce((sum, item) => {
            const unitPrice = Number(item.unitPrice) || 0;
            const quantity = Number(item.quantity) || 0;
            return sum + unitPrice * quantity;
        }, 0);
    };

    const calculateTax = () => {
        return lineItems.reduce((sum, item) => {
            const unitPrice = Number(item.unitPrice) || 0;
            const quantity = Number(item.quantity) || 0;
            const taxRate = Number(item.taxRate) || 0;
            return sum + unitPrice * quantity * (taxRate / 100);
        }, 0);
    };

    const calculateTotal = () => {
        const subTotal = calculateSubTotal();
        const tax = calculateTax();
        const discount = Number(formData.discount || editData.discount) || 0; // ✅ Use discount from formData
        return Math.max(subTotal + tax - discount, 0); // Prevent negative totals
    };

    return (
        <div className="mb-9">
            <h2 className="mb-4">Add Invoice</h2>
            {loading && <GenericFormLoader />}
            <Row>
                <Col lg={8} xxl={9}>
                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        <div className="bg-white p-5 rounded-3">
                            <Row className="g-3 mb-4">
                                <Col sm={4}>
                                    <Form.Group controlId="clientName">
                                        <Form.Control
                                            type="text"
                                            name="clientName"
                                            placeholder="Client Name"
                                            value={formData.clientName}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Client Name.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="invoiceNo">
                                        <Form.Control
                                            type="text"
                                            name="invoiceNo"
                                            placeholder="Invoice No"
                                            value={formData.invoiceNo}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        />
                                        <Form.Control.Feedback type="invalid">
                                            Please Enter Invoice No.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                                <Col sm={4}>
                                    <Form.Group controlId="invoiceDate">
                                        <Form.Control
                                            type="date"
                                            name="invoiceDate"
                                            value={formData.invoiceDate}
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
                                    <Form.Group controlId="dueDate">
                                        <Form.Control
                                            type="date"
                                            name="dueDate"
                                            value={formData.dueDate}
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
                                    <Form.Group controlId="status">
                                        <Form.Select
                                            name="status"
                                            value={formData.status}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Status</option>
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
                            <Row>
                                <Col sm={4}>
                                    <FormCheck name="isRecurring"
                                        type="switch"
                                        id="recurring-switch"
                                        label="This is recurring invoice"
                                        checked={formData.isRecurring}
                                        onChange={(e) =>
                                            setFormData(prev => ({
                                                ...prev,
                                                isRecurring: e.target.checked
                                            }))
                                        }
                                        disabled={viewOnly}

                                    />
                                </Col>
                                <Col sm={4}>
                                      <Form.Group controlId="recuringCycle">
                                        <Form.Select
                                            name="recuringCycle"
                                            value={formData.recuringCycle}
                                            onChange={onChange}
                                            required
                                            disabled={viewOnly}
                                        >
                                            <option value="">Select Cycle</option>
                                            <option value="day">Day</option>
                                            <option value="month">Month</option>
                                            <option value="year">Year</option>

                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid">
                                            Please select Cycle.
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="primary" className="px-4 py-2" disabled={viewOnly || showLineItems} onClick={() => {
                                    setShowLineItems(true);
                                    setLineItems([{
                                        product: "",
                                        quantity: "",
                                        unitPrice: "",
                                        taxRate: ""
                                    }])
                                }}>
                                    Add Item
                                </Button>
                            </div>

                            {showLineItems && (
                                <div className="mt-4"> {/* <-- Adds margin-top */}
                                    {/* Product/Service Table Header */}
                                    <Table>
                                        <thead>
                                            <tr>
                                                <th>Product/Service</th>
                                                <th>QTY</th>
                                                <th>Unit Price</th>
                                                <th>Tax</th>
                                                <th>Amount</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {lineItems.map((item, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        <Form.Control
                                                            type="text"
                                                            value={item.product}
                                                            onChange={(e) =>
                                                                handleInputChange(index, 'product', e.target.value)
                                                            }
                                                            placeholder="Product or service"
                                                            required
                                                            disabled={viewOnly}
                                                        />
                                                    </td>
                                                    <td>
                                                        <Form.Control
                                                            type="number"
                                                            value={item.quantity}
                                                            placeholder="Quantity"
                                                            onChange={(e) =>
                                                                handleInputChange(index, 'quantity', Number(e.target.value))
                                                            }
                                                            min={0}
                                                            required
                                                            disabled={viewOnly}
                                                        />
                                                    </td>
                                                    <td>
                                                        <Form.Control
                                                            type="number"
                                                            value={item.unitPrice}
                                                            placeholder="Unit Price"
                                                            onChange={(e) =>
                                                                handleInputChange(index, 'unitPrice', e.target.value)
                                                            }
                                                            required
                                                            disabled={viewOnly}
                                                        />
                                                    </td>
                                                    <td>
                                                        <Form.Control
                                                            type="number"
                                                            value={item.taxRate}
                                                            placeholder="0%"
                                                            onChange={(e) =>
                                                                handleInputChange(index, 'taxRate', Number(e.target.value))
                                                            }
                                                            min={0}
                                                            required
                                                            disabled={viewOnly}
                                                        />
                                                    </td>
                                                    <td style={{ paddingTop: '1.4rem' }}>
                                                        {((Number(item.unitPrice) + Number(item.unitPrice) * Number(item.taxRate) / 100) * Number(item.quantity)).toFixed(2) || 0.00}
                                                    </td>
                                                    <td style={{ paddingTop: '0.6rem' }}>
                                                        <Button
                                                            variant="link"
                                                            onClick={() => handleRemoveService(index)}
                                                            disabled={lineItems.length === 1 || viewOnly} // Prevent removing last row
                                                        >
                                                            <UilTrash className="me-1 text-danger" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}

                                            <tr>
                                                <td colSpan={6} style={{ paddingTop: '0.5rem' }}>
                                                    <Button variant="link" onClick={handleAddNewService} style={{ margin: 0, padding: 0 }} disabled={viewOnly}>
                                                        <UilPlusCircle size={16} className="me-2" />
                                                        Add New Service
                                                    </Button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>


                                    {/* Discount + Totals */}
                                    <Row className="g-0 justify-content-end">
                                        <Col sm={3}>
                                            <Form.Group controlId="discountType">
                                                <Form.Select
                                                    name="discountType"
                                                    value={formData.discountType}
                                                    onChange={onChange}
                                                    disabled={viewOnly}
                                                >
                                                    <option value="">Select Discount</option>
                                                    <option value="day">Day</option>
                                                    <option value="month">Month</option>
                                                    <option value="year">Year</option>

                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    Please select Cycle.
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col sm={2}>
                                            <Form.Group controlId="discount">
                                                <Form.Control
                                                    type="number"
                                                    name="discount"
                                                    placeholder="0.00"
                                                    value={formData.discount}
                                                    onChange={onChange}
                                                    disabled={viewOnly}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    Please Enter Discount
                                                </Form.Control.Feedback>
                                            </Form.Group>
                                        </Col>
                                        <Col sm={4}>
                                            <div className="text-end">
                                                <div>Sub Total: £{calculateSubTotal().toFixed(2)}</div>
                                                <div>Discount: £{Number(formData.discount).toFixed(2)}</div>
                                                <div>Tax: £{calculateTax().toFixed(2)}</div>
                                                <div><strong>Total: £{calculateTotal().toFixed(2)}</strong></div>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            )}

                            <div className="d-flex justify-content-end mt-5">
                                <Button variant="outline-primary" className="me-2 px-4 py-2" onClick={() => navigate('/finance/invoice-list')}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary" className="px-4 py-2" disabled={viewOnly}>
                                    {editData ? "Update Invoice" : "Add Invoice"}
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

export default InvoiceAdd;
