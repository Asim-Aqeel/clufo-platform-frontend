// src/components/Loader.tsx
import React from 'react';
import { Spinner } from 'react-bootstrap';

interface LoaderProps {
  /** Text to display beneath the spinner */
  message?: string;
}

const GenericLoader: React.FC<LoaderProps> = ({ message = 'Loading...' }) => (
  <div
    className="
      position-fixed top-0 start-0 w-100 h-100
      d-flex justify-content-center align-items-center
      bg-white bg-opacity-75
    "
    style={{ zIndex: 9999 }}
  >
    <div className="text-center">
      <Spinner animation="border" role="status" />
      <div className="mt-2 text-secondary">{message}</div>
    </div>
  </div>
);

export default GenericLoader;
