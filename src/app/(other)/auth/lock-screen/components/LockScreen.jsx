import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import PasswordFormInput from '@/components/form/PasswordFormInput';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
const LockScreen = () => {
  const lockScreenSchema = yup.object({
    password: yup.string().required('Please enter your password')
  });
  const {
    control,
    handleSubmit
  } = useForm({
    resolver: yupResolver(lockScreenSchema)
  });
  useEffect(() => {
    document.body.classList.add('bg-auth', 'vh-100');
    return () => {
      document.body.classList.remove('bg-auth', 'vh-100');
    };
  }, []);
  return <>
      <div className="d-flex flex-column h-100 p-3">
        <div className="d-flex flex-column flex-grow-1">
          <Row className="h-100 justify-content-center">
            <Col xxl={7}>
              <Row className="justify-content-center h-100">
                <Col lg={6} className="py-lg-5">
                  <Card className="mb-0 p-4 d-flex flex-column justify-content-center">
                    <div className="auth-logo mb-4">
                      <Link to="/" className="logo-dark">
                        <img src={logoDark} height={24} alt="logo dark" />
                      </Link>
                      <Link to="/" className="logo-light">
                        <img src={logoLight} height={24} alt="logo light" />
                      </Link>
                    </div>
                    <h2 className="fw-bold fs-24">Hi ! Gaston</h2>
                    <p className="text-muted mt-1 mb-4">Enter your password to access the admin.</p>
                    <div className="mb-3">
                      <Form className="authentication-form" onSubmit={handleSubmit(() => {})}>
                        <PasswordFormInput control={control} name="password" containerClassName="mb-3" placeholder="Enter your password" id="password-id" />
                        <div className="mb-1 text-center d-grid">
                          <button className="btn btn-primary" type="submit">Sign In</button>
                        </div>
                      </Form>
                    </div>
                    <p className="text-muted text-center mb-0">
                      Not you? return
                      <Link to="/auth/sign-in" className="text-dark fw-bold ms-1">Sign Up</Link>
                    </p>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </div>

    </>;
};
export default LockScreen;