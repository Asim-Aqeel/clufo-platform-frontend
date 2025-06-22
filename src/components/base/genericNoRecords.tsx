// src/components/EmptyState.tsx
import React from 'react';

interface EmptyStateProps {
  /** Icon element to display (e.g. <UilBox size={48} />) */
  icon: React.ReactNode;
  /** Main message shown under the icon */
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  message = 'No records found',
}) => (
  <div
    className="
      w-100 h-100
      d-flex flex-column justify-content-center align-items-center
      text-center py-5
    "
  >
    <div className="mb-3 text-secondary">{icon}</div>
    <div className="fs-5 text-secondary">{message}</div>
  </div>
);

export default EmptyState;
