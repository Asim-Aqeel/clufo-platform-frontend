import { useEffect, useRef, useState } from 'react';
import { apiCall } from 'helpers/api';
import { useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
  const [status, setStatus] = useState('Finalizing payment...');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const hasFetched = useRef(false); // <-- guard flag

  const getPaymentMessage = async () => {
    try {
      const orderId = new URLSearchParams(window.location.search).get('orderId');
      if (!orderId) throw new Error("Missing payment token");

      const result = await apiCall('/api/payment/payment-success', {
        method: 'POST',
        body: { orderId }
      });

      if ((result as any)?.message === 'Payment was already processed') {
        setStatus('✅ Payment was already processed');
        setIsLoading(false);
        return;
      }

      if ((result as any)?.status === 'success') {
        setStatus('🎉 Payment successful!');
        setIsLoading(false);
      }

    } catch (err: any) {
      setStatus('❌ Payment verification failed. Please contact support.');
      setIsLoading(false);
    }
  };

useEffect(() => {
  if (hasFetched.current) return; // <-- guard against multiple runs
  hasFetched.current = true;
  getPaymentMessage();
}, []);


  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card p-4 p-md-5 shadow-sm" style={{ maxWidth: '500px', width: '100%' }}>
        {isLoading ? (
          <div className="d-flex justify-content-center mb-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            {status.startsWith('🎉') ? (
              <div className="bg-success text-white rounded-circle d-flex justify-content-center align-items-center mx-auto mb-3"
                style={{ width: '60px', height: '60px', fontSize: '30px' }}>
                ✓
              </div>
            ) : (
              <div className="bg-danger text-white rounded-circle d-flex justify-content-center align-items-center mx-auto mb-3"
                style={{ width: '60px', height: '60px', fontSize: '30px' }}>
                ✕
              </div>
            )}
          </>
        )}

        <h2 className="h4 text-center mb-3 fw-bold">{status}</h2>

        {!isLoading && status.startsWith('🎉') && (
          <>
            <p className="text-muted text-center mb-2">
              Thank you for your purchase! Your order is being processed.
            </p>
            <p className="text-muted text-center small mb-4">
              A confirmation email has been sent to your registered email address.
            </p>
          </>
        )}

        {!isLoading && status.startsWith('❌') && (
          <p className="text-muted text-center mb-4">
            We encountered an issue verifying your payment. Please check your email or contact our support team.
          </p>
        )}

        <div className="d-grid gap-2 d-md-flex justify-content-md-center">
          {!isLoading && (
            <button
              onClick={() => navigate('/')}
              className="btn btn-primary px-4"
            >
              Back to Login
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default PaymentSuccess;