// src/hooks/useModal.ts
import { useState } from 'react';

/**
 * A simple hook to control modal visibility.
 */
export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  return { isOpen, open, close };
}


// src/components/GenericModal.tsx
import React, { ReactNode } from 'react';
import { Modal, Button } from 'react-bootstrap';

interface GenericModalProps {
  show: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'sm' | 'lg' | 'xl';
  backdrop?: boolean | 'static';
  keyboard?: boolean;
  confirmText?: string;
  onConfirm?: () => void;
  confirmDisabled?: boolean;
}

/**
 * A generic, reusable modal component supporting optional static backdrop,
 * keyboard disabling, custom footer buttons, and confirm action.
 */
export const GenericModal: React.FC<GenericModalProps> = ({
  show,
  onClose,
  title,
  children,
  size = 'lg',
  backdrop = true,
  keyboard = true,
  confirmText,
  onConfirm,
  confirmDisabled,

}) => (
  <Modal
    show={show}
    onHide={onClose}
    size={size}
    backdrop={backdrop}
    keyboard={keyboard}
    centered
  >
    {title && (
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
    )}
    <Modal.Body>{children}</Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onClose}>
        Close
      </Button>
      {confirmText && onConfirm && (
        <Button 
        variant="primary" 
        onClick={onConfirm}
        disabled={confirmDisabled}>
          {confirmText}
        </Button>
      )}
    </Modal.Footer>
  </Modal>
);
