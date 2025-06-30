import { apiCall } from 'helpers/api';
import { useRef, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import toast from 'react-hot-toast';

interface OtpModalProps {
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const OtpModal = ({ show, onClose, onSuccess }: OtpModalProps) => {
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const [hasError, setHasError] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const focusInput = (index: number) => {
    if (inputsRef.current[index]) {
      inputsRef.current[index]?.focus();
    }
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    setHasError(false);

    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    if (value && index < 5) {
      focusInput(index + 1);
    }

    if (newOtp.every(d => d !== "")) {
      handleVerify(newOtp);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (otpValues[index]) {
        const newOtp = [...otpValues];
        newOtp[index] = "";
        setOtpValues(newOtp);
        setHasError(false);
      } else if (index > 0) {
        focusInput(index - 1);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pasteData = e.clipboardData.getData('Text').replace(/\D/g, '').slice(0, 6);
    if (!pasteData) return;

    const newOtp = pasteData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtpValues(newOtp);

    setHasError(false);

    const nextEmptyIndex = newOtp.findIndex(d => d === "");
    if (nextEmptyIndex !== -1) {
      focusInput(nextEmptyIndex);
    } else {
      // All filled, focus last input
      focusInput(5);
      inputsRef.current[5]?.blur(); // optional: blur last input if you want
      handleVerify(newOtp);
    }
  };


  const handleVerify = (otpArr: string[]) => {
    const otp = otpArr.join("");
    verifyOTP(otp);
  };

  const verifyOTP = async (otp: string) => {
    const otpToken = localStorage.getItem("otpToken");
    const response = await apiCall(`/api/user/verify-otp`, {
      method: 'POST',
      body: { otp, otpToken }
    });

    if (response.data.status === "success") {
      toast.success("OTP Verified");
      onSuccess();
      setOtpValues(["", "", "", "", "", ""]);
      setHasError(false);
      localStorage.removeItem("otpToken")
    } else {
      if(response.data.message == "jwt expired"){
        localStorage.removeItem("otpToken")
        toast.error("OTP Expire");
        return
      }
      toast.error("OTP Not Verified");
      setHasError(true);
    }
  };

  const onModalClose = () => {
    setOtpValues(["", "", "", "", "", ""])
    setHasError(false);
    onClose()
  }
  return (
    <Modal show={show} onHide={onModalClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Enter OTP</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="d-flex justify-content-center gap-2">
          {otpValues.map((digit, idx) => (
            <Form.Control
              key={idx}
              type="text"
              value={digit}
              onChange={e => handleChange(idx, e.target.value)}
              onKeyDown={e => handleKeyDown(idx, e as any)}
              onPaste={handlePaste}
              ref={el => inputsRef.current[idx] = el}
              maxLength={1}
              inputMode="numeric"
              className={`text-center border rounded focus:outline-none ${hasError ? "border-danger" : "border-secondary"
                }`}
              style={{ width: '3rem', fontSize: '1.5rem' }}
            />
          ))}
        </div>
      </Modal.Body>
      <Modal.Footer>
        {/* <Button variant="secondary" onClick={onModalClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={() => handleVerify(otpValues)}
          disabled={otpValues.includes("")}
        >
          Verify
        </Button> */}
      </Modal.Footer>
    </Modal>
  );
};

export default OtpModal;
