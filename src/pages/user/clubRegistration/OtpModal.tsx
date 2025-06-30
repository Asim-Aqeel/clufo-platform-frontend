import { apiCall } from 'helpers/api';
import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import toast from 'react-hot-toast';

interface OtpModalProps {
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const OtpModal = ({ show, onClose, onSuccess }: OtpModalProps) => {
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    // For now we simply call onSuccess if any OTP is entered
    if (otp.trim()) {
      verifyOTP(otp)
      // onSuccess();
    } else {
      alert("Please enter OTP");
    }
  };

  const verifyOTP = async (otp: any) => {
    const otpToken = localStorage.getItem("otpToken")
    const response = await apiCall(`/api/user/verify-otp`, { method: 'POST', body: { otp: otp, otpToken: otpToken } });
    if (response.data.status == "success") {
      toast.success("OTP Verified")
      onSuccess();
      setOtp("")
    } else {
      toast.error("OTP Not Verified")
    }
  }

  const closeModal = () => {
    setOtp("")
    onClose();
  }
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Enter OTP</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="otpInput">
            <Form.Label>OTP Code</Form.Label>
            <Form.Control
              type="text"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder="Enter your OTP"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={closeModal}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleVerify}>
          Verify
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default OtpModal;
