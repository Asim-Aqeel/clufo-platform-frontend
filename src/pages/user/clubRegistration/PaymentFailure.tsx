import { useEffect, useState } from 'react';
import { apiCall } from 'helpers/api';
import { useNavigate } from 'react-router-dom';

const PaymentFailure = () => {
  const [status, setStatus] = useState('Verifying payment status...');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const processFailure = async () => {
    try {
      const orderId = new URLSearchParams(window.location.search).get('orderId');
      if (orderId) {
        await apiCall('/api/payment/payment-failure', {
          method: 'POST',
          body: { orderId }
        });
      }
      setStatus('❌ Payment failed or was cancelled.');
      setIsLoading(false);
    } catch (err: any) {
      console.error(err);
      setStatus('⚠️ Error confirming payment status.');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    processFailure();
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
          <div className="bg-danger text-white rounded-circle d-flex justify-content-center align-items-center mx-auto mb-3" 
               style={{ width: '60px', height: '60px', fontSize: '30px' }}>
            ✕
          </div>
        )}
        
        <h2 className="h4 text-center mb-3 fw-bold">{status}</h2>
        
        {!isLoading && (
          <>
            <p className="text-muted text-center mb-2">
              We couldn't process your payment. Please try again or contact support if the problem persists.
            </p>
            <p className="text-muted text-center small mb-4">
              No amount has been deducted from your account.
            </p>
          </>
        )}
        
        <div className="d-grid gap-2 d-md-flex justify-content-md-center">
          <button 
            onClick={() => navigate('/login')} 
            className="btn btn-primary px-4"
          >
            Back to Login
          </button>
          {!isLoading && status.startsWith('❌') && (
            <button 
              onClick={() => navigate('/checkout')} 
              className="btn btn-outline-primary px-4"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;