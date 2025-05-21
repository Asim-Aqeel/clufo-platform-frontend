import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useEffect } from 'react';
import LoginFrom from './LoginFrom';
import { Card, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
const SignIn = () => {
  useEffect(() => {
    document.body.classList.add('bg-auth', 'vh-100');
    return () => {
      document.body.classList.remove('bg-auth', 'vh-100');
    };
  }, []);
  return <div className="d-flex flex-column h-100 p-3">
      <div className="d-flex flex-column flex-grow-1">
        <Row className="h-100 justify-content-center">
          <Col xxl={7}>
            <Row className="justify-content-center h-100">
              <Col lg={6} className="py-lg-5">
                <Card className="mb-0 p-4 d-flex flex-column h-100 justify-content-center">
                  <div className="auth-logo mb-4">
                    <Link to="/" className="logo-dark">
                      <img src={logoDark} height={24} alt="logo dark" />
                    </Link>
                    <Link to="/" className="logo-light">
                      <img src={logoLight} height={24} alt="logo light" />
                    </Link>
                  </div>
                  <h2 className="fw-bold fs-24">Sign In</h2>
                  <p className="text-muted mt-1 mb-4">Enter your email address and password to access
                    admin panel.</p>
                  <div className="mb-5">
                   <LoginFrom />
                    <p className="mt-3 fw-semibold no-span">OR sign with</p>
                    <div className="d-grid gap-2">
                      <a href="" className="btn btn-soft-dark"><IconifyIcon icon='bxl:google' className="fs-20 me-1" /> Sign in with
                        Google</a>
                      <a href="" className="btn btn-soft-primary"><IconifyIcon icon='bxl:facebook' className="fs-20 me-1" /> Sign in with
                        Facebook</a>
                    </div>
                  </div>
                  <p className="text-muted text-center mb-0">Don't have an account? <Link to="/auth/sign-up" className="text-dark fw-bold ms-1">Sign Up</Link></p>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>;
};
export default SignIn;