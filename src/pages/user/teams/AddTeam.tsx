import Button from "components/base/Button";
import PhoenixReactRange from "components/forms/PhoenixReactRange";
import { useState } from "react";
import { Form, Row, Col } from "react-bootstrap";

const AddTeam = () => {
  const [values, setValues] = useState({
    ageRange: [10, 18],
  });

  const [formData, setFormData] = useState({
    teamName: "",
    publicDisplayName: "",
  });

  const onChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validation = false; // Placeholder for actual validation state

  return (
    <div className="mb-9">
      <h2 className="mb-4">Add New Team</h2>
      <Row>
        <Col lg={8} xxl={8}>
          <div className="bg-white p-5 rounded-3">
            <Form.Group className="mb-4">
              {/* <Form.Label className="fw-normal">Team Name</Form.Label>  */}
              <Form.Control
                type="text"
                name="teamName"
                placeholder="Team Name"
                value={formData.teamName}
                onChange={onChange}
                // Add validation props if needed
                // required={validation}
                // isInvalid={validation && !formData.teamName}
              />
              {/* <Form.Control.Feedback type="invalid">
                This field is required.
              </Form.Control.Feedback> */}
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="">Age Range</Form.Label>
              {/* Using a smaller font size class. fs-7 or fs--1/fs--2 are common in custom themes for very small text.
                  If fs-6 is still too large, try fs-7 or check your Phoenix theme's specific tiny font classes. */}
              <p className=" fs-9 mb-2"> {/* Reduced font size and mb-2 for tighter spacing */}
                Set the age range you want to add this team
              </p>
              <PhoenixReactRange
                values={values["ageRange"]}
                variant="primary-lighter"
                min={0}
                max={20}
                trackHeight={'2px'}
                onChange={(val) => setValues({ ...values, ageRange: val })}
                classNames={'phoenix-react-range-slim mb-4'}
                tooltips={false}
                className="mt-3"
              />
              <div className="d-flex justify-content-between mt-2">
                {/* These numbers look like standard body text, not ultra-small */}
                <span className="text-800">{values.ageRange[0]}</span>
                <span className="text-800">{values.ageRange[1]}</span>
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              {/* <Form.Label className="fw-normal">Public Display Name</Form.Label> */}
              <Form.Control
                type="text"
                name="publicDisplayName"
                placeholder="Public Display Name"
                value={formData.publicDisplayName}
                onChange={onChange}
                // Add validation props if needed
                // required={validation}
                // isInvalid={validation && !formData.publicDisplayName}
              />
              {/* <Form.Control.Feedback type="invalid">
                This field is required.
              </Form.Control.Feedback> */}
            </Form.Group>

            <div className="d-flex justify-content-end mt-5">
              <Button variant="outline-primary" className="me-2 px-4 py-2"> {/* Added py-2 for vertical padding */}
                Save Draft
              </Button>
              <Button variant="primary" className="px-4 py-2"> {/* Added py-2 for vertical padding */}
                Add Team
              </Button>
            </div>
          </div>
        </Col>
        <Col lg={4} xxl={4}>
          <div className="bg-soft-primary p-4 rounded-3 h-100">
            <div className="d-flex align-items-center mb-3">
              <span className="icon-wrapper me-2 fs-5"> {/* Slightly adjusted icon size to fs-5, looks better proportioned */}
                <i className="fas fa-lightbulb text-primary"></i>
              </span>
              <h5 className="mb-0 text-primary fw-bold">Tips adding team</h5>
            </div>
            {/* Using fs-7 for list items to make them smaller */}
            <ul className="list-unstyled text-400 fs-8">
              <li className="mb-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </li>
              <li className="mb-2">
                Sed ut ante quis velit sodales interdum at vel elit.
              </li>
              <li className="mb-2">
                Nunc dictum nibh vitae ipsum sodales pharetra finibus sit amet
                quam.
              </li>
              <li>Donec ut dui id diam dapibus fringilla.</li>
            </ul>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default AddTeam;