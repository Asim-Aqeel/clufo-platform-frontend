import { Spinner } from "react-bootstrap";

const GenericFormLoader = () => (
  <div
    className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75"
    style={{ zIndex: 10 }}
  >
    <div className="text-center">
      <Spinner animation="border" role="status" />
      <div className="mt-2 text-secondary">Saving...</div>
    </div>
  </div>
);

export default GenericFormLoader;