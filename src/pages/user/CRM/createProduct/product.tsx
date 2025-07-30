import Button from "components/base/Button";
import { useCallback, useEffect, useState, } from "react";
import { Form, Row, Col } from "react-bootstrap";
import { UilPlusCircle, UilUpload, UilTimesCircle, UilTrashAlt, UilTrash } from '@iconscout/react-unicons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from '@fortawesome/free-regular-svg-icons';
import { apiCall } from "helpers/api";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import GenericLoader from 'components/base/GenericLoader';
import Select, { MultiValue } from 'react-select';



interface FormData {
  image: File | null;
  previewImage: string | null;
  productTitle: string;
  sku: string;
  productType: string;
  category: string;
  productDescription: string;
  price: string;
  salePrice: string;
  currentStockLevel: string;
  lowStockLevel: string;
  shippingCharge: string;
  locationName: string;
  shippingCharge1: string;
  single: string;
  singlePrice: string;
  VariantName: string;
  VariantValue: string;
}

const singleListOptions = ['single', 'double', 'triple'];
const varientOptions = [
  { label: 'Text', value: 'text' },
  { label: 'Textarea', value: 'textarea' },
  { label: 'Number', value: 'number' },
  { label: 'Checkbox', value: 'checkbox' },
  { label: 'Dropdown', value: 'dropdown' },
  { label: 'Radio', value: 'radio' },
];

interface ErrorState {
  [key: string]: string;
}
const CreateProduct: React.FC = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state;
  const _id = location.state?._id;
  const viewOnly = location.state?.viewOnly;
  const [errors, setErrors] = useState<ErrorState>({});
  const [loader, setLoader] = useState(false);
  const [validated, setValidated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    image: null as File | null,
    previewImage: editData?.imageUrl || null,
    productTitle: '',
    sku: '',
    productType: '',
    category: '',
    productDescription: '',
    price: '',
    salePrice: '',
    currentStockLevel: '',
    lowStockLevel: '',
    shippingCharge: '',
    locationName: '',
    shippingCharge1: '',
    single: '',
    singlePrice: '',
    VariantName: '',
    VariantValue: '',
  });


  useEffect(() => {
    if (editData) {
      setFormData({
        ...editData,
        previewImage: editData.imageUrl || null
      });
    }

  }, [editData]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
          if (value !== undefined && value !== null) {
            data.append(key, value);
          }
        })

        if (editData) {
          await updateProduct(data)
        } else {
          await createProduct(data)
        }
      } catch (error: any) {
        toast.error(`Error: ${error.message || 'Something went wrong'}`);
      }
    }

    setValidated(true);
  };

  const createProduct = async (data: any) => {
    try {
      await apiCall('/api/club/product', {
        method: 'POST',
        body: data
      });
      navigate('/product/product-list');
    } catch (error: any) {
      toast.error(`Error: ${error.message || 'Something went wrong'}`);
    }
  }

  const updateProduct = async (data: any) => {
    try {
      await apiCall(`/product/product-list/${_id}`, {
        method: 'PUT',
        body: data
      });
      navigate('/product/product-list');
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
    const el = document.getElementById('product-image') as HTMLInputElement | null;
    if (el) el.value = '';

    setErrors(prev => ({
      ...prev,
      [`image`]: `Image is required`
    }));
  };

  return (
    <div className="mb-9">
      <h2 className="mb-4">Add New Product</h2>
      {loader ? <GenericLoader message="loading teams" /> : <Row className="justify-content-center">

        <Row>
          <Col lg={8} xxl={9}>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <div className="bg-white p-5 rounded-3">
                <br />

                {/* Summary */}
                <Row className="mb-5 align-items-start">
                  <Col md={3}>
                    <h3 className="fw-bold">Summary</h3>
                    <p className="text-muted medium">Edit your product description and necessary information from here</p>
                  </Col>
                  <Col md={9}>
                    <Row className="mb-3">
                      <Col md={6}>

                        <Form.Control
                          type="text"
                          name="productTitle"
                          placeholder="Product Title"
                          value={formData.productTitle || ''}
                          onChange={onChange}
                          required
                        />


                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Control
                            type="text"
                            name="sku"
                            placeholder="SKU"
                            value={formData.sku || ''}
                            onChange={onChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="mb-3">
                      <Col md={6}>
                        <Form.Select
                          as="select"
                          name="productType"
                          value={formData.productType || ''}
                          onChange={onChange}
                          required
                        >
                          <option value="">Select Industry</option>
                          <option value="Tech">Tech</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Finance">Finance</option>
                        </Form.Select>
                      </Col>

                      <Col md={6}>
                        {renderError('category')}

                        <Form.Select
                          as="select"
                          name="category"
                          value={formData.category || ''}
                          onChange={onChange}
                          required
                        >
                          <option value="">Select Category</option>
                          <option value="classA">class A</option>
                          <option value="classB">class B</option>
                          <option value="classC">class C</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    {/* <Form.Control as="textarea" name="description" rows={3} placeholder="Product Description" /> */}
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="productDescription"
                      placeholder="description"
                      value={formData.productDescription || ''}
                      onChange={onChange}
                      required
                    />
                  </Col>
                </Row>

                <div className="my-4" style={{ borderBottom: '1px solid #f1f1f1' }}></div>
                <br />

                {/* Upload Images */}

                <Row className="mb-5">
                  <Col md={3}>
                    <h3 className="fw-bold">Upload new product images</h3>
                    <p className="text-muted medium">Upload your product image gallery here</p>
                  </Col>

                  <Col md={9}>
                    <div
                      className={`p-4 border rounded bg-light text-center d-flex flex-column align-items-center justify-content-center ${errors.image ? 'border-danger' : ''}`}
                      style={{ position: "relative", cursor: "pointer", height: 150 }}
                      onClick={() => !formData.previewImage && document.getElementById('product-image')?.click()}
                    >
                      <label
                        htmlFor="product-image"
                        style={{ cursor: "pointer", display: formData.previewImage ? "none" : "block" }}
                      >
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                          <path d="M20 28V12M20 12L13 19M20 12L27 19" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <p className="mt-2 text-muted">
                          Drop file here or <span className="upload-link text-primary">upload</span> your image
                        </p>
                        <small className="text-muted">Recommended size: 200 × 200 px</small>
                      </label>

                      <input
                        type="file"
                        id="product-image"
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                        accept="image/*"
                        required={!editData && !formData.previewImage}
                      />

                      {formData.previewImage && (
                        <div style={{ marginTop: 10, position: 'relative' }}>
                          <img
                            src={formData.previewImage}
                            alt="Product Image"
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

                </Row>

                <div className="my-4" style={{ borderBottom: '1px solid #f1f1f1' }}></div>
                <br />

                {/* Pricing */}
                <Row className="mb-5">
                  <Col md={3}>
                    <h3 className="fw-bold">Pricing</h3>
                    <p className="text-muted medium">Add your product pricing here</p>
                  </Col>
                  <Col md={9}>
                    <Row>
                      <Col md={6}>
                        {/* <Form.Control name="price" placeholder="£ Price" /> */}
                        <Form.Control
                          type="text"
                          name="price"
                          placeholder="£ Price"
                          value={formData.price || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                      <Col md={6}>
                        {/* <Form.Control name="salePrice" placeholder="£ Sale Price" /> */}
                        <Form.Control
                          type="text"
                          name="salePrice"
                          placeholder="£ Sale Price"
                          value={formData.salePrice || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                    </Row>
                  </Col>
                </Row>
                <div className="my-4" style={{ borderBottom: '1px solid #f1f1f1' }}></div>
                <br />

                {/* Inventory Tracking */}
                <Row className="mb-5">
                  <Col md={3}>
                    <h3 className="fw-bold">Inventory Tracking</h3>
                    <p className="text-muted medium">Add your product inventory info here</p>
                  </Col>
                  <Col md={9}>
                    <Row className="mb-3">
                      <Col md={6}>
                        <Form.Control
                          type="text"
                          name="currentStockLevel"
                          placeholder="Current Stock Level"
                          value={formData.currentStockLevel || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                      <Col md={6}>
                        <Form.Select
                          as="select"
                          name="lowStockLevel"
                          value={formData.lowStockLevel || ''}
                          onChange={onChange}
                          required
                        >
                          <option value="">Stock Level</option>
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </Form.Select>
                      </Col>
                    </Row>
                    <Form.Check
                      type="switch"
                      label="Enable Coming Soon Product"
                      name="comingSoon"
                      className="mt-2"
                    />
                  </Col>
                </Row>
                <div className="my-4" style={{ borderBottom: '1px solid #f1f1f1' }}></div>
                <br />

                {/* Shipping */}
                <Row className="mb-5">
                  <Col md={3}>
                    <h3 className="fw-bold">Shipping</h3>
                    <p className="text-muted medium">Add your shipping info here</p>
                  </Col>

                  <Col md={9}>
                    {/* Free Shipping */}
                    <Row className="mb-3 align-items-center">
                      <Col md={4} className="d-flex align-items-center gap-2">
                        <Form.Check
                          type="switch"
                          id="freeShipping"
                          label="Free Shipping"
                        />
                      </Col>
                      <Col md={8}>
                        <Form.Control
                          type="text"
                          name="shippingCharge"
                          placeholder="£ Shipping Charge"
                          value={formData.shippingCharge || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                    </Row>

                    {/* Location-Based Shipping */}
                    <Row className="mb-3 align-items-center">
                      <Col md={12} className="d-flex align-items-center gap-2 mb-2">
                        <Form.Check
                          type="switch"
                          id="locationShipping"
                          label="Location Based Shipping"
                        />
                      </Col>
                      <Col md={5}>
                        {/* <Form.Control name="locationName" placeholder="Location Name" /> */}
                        <Form.Control
                          type="text"
                          name="locationName"
                          placeholder="Location Name"
                          value={formData.locationName || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                      <Col md={5}>
                        {/* <Form.Control name="locationShippingCharge" placeholder="£ Shipping Charge" /> */}
                        <Form.Control
                          type="text"
                          name="shippingCharge1"
                          placeholder="£ Shipping Charge"
                          value={formData.shippingCharge1 || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                      <Col xs={2} className="d-flex justify-content-start">
                        <a href="#!" className="text-primary text-decoration-underline">
                          <UilPlusCircle size={20} className="me-1" />
                        </a>
                      </Col>
                    </Row>
                  </Col>
                </Row>



                <div className="mb-5" style={{ borderBottom: '1px solid #eee' }}></div>

                {/* Variant Options */}
                <Row className="mb-5">
                  <Col md={3}>
                    <h3 className="fw-bold">Variant Options</h3>
                    <p className="text-muted medium">Add your product variants here</p>
                  </Col>

                  <Col md={9}>
                    <Row className="mb-3 align-items-center">
                      <Col md={5}>
                        <Form.Select
                          as="select"
                          name="single"
                          value={formData.single || ''}
                          onChange={onChange}
                          required
                        >
                          <option value="">Single Select</option>
                          <option value="singles">single</option>
                          <option value="double">double</option>
                          <option value="triple">triple</option>
                        </Form.Select>
                      </Col>

                      <Col md={5}>
                        <Form.Control
                          type="text"
                          name="singlePrice"
                          placeholder="£ 25.00"
                          value={formData.singlePrice || ''}
                          onChange={onChange}
                          required
                        />
                      </Col>
                      <Col xs={2} className="d-flex justify-content-start">
                        <a href="#!" className="text-danger text-decoration-underline">
                          <UilTrash size={20} className="me-1" />
                        </a>
                      </Col>

                    </Row>


                    <Row>
                      <Col md={5}>
                        <Form.Select
                          as="select"
                          name="VariantName"
                          value={formData.VariantName || ''}
                          onChange={onChange}
                          required
                        >
                          <option value="">Single</option>
                          <option value="radio">Radio</option>
                          <option value="text">Text</option>
                          <option value="dropdown">Dropdown</option>
                        </Form.Select>
                      </Col>
                      <Col md={5}>
                        <Form.Control name="variantValue" placeholder="Variant Value" />
                      </Col>
                      <Col xs={2} className="d-flex justify-content-start">
                        <a href="#!" className="text-primary text-decoration-underline">
                          <UilPlusCircle size={20} className="me-1" />
                        </a>
                      </Col>
                    </Row>
                  </Col>
                </Row>


                {/* Submit Buttons */}
                <div className="d-flex justify-content-end">
                  <Button variant="light" className="me-3" onClick={() => navigate('/product/product-list')}>Save Draft</Button>
                  <Button variant="primary" type="submit" disabled={viewOnly}>
                    {editData ? "Update Product" : "Add Product"}
                  </Button>
                </div>
              </div>
            </Form>
          </Col>

          {/* Right Sidebar */}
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
      </Row>}
    </div>
  );
};



export default CreateProduct;
