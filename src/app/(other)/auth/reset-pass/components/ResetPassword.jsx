import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import TextFormInput from '@/components/form/TextFormInput';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
const ResetPassword = () => {
  const resetPasswordSchema = yup.object({
    email: yup.string().email('Please enter a valid email').required('please enter your email')
  });
  const {
    control,
    handleSubmit
  } = useForm({
    resolver: yupResolver(resetPasswordSchema)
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
                    <h2 className="fw-bold fs-24">Reset Password</h2>
                    <p className="text-muted mt-1 mb-4">Enter your email address and we'll send you an
                      email with instructions to reset your password.</p>
                    <div>
                      <Form className="authentication-form" onSubmit={handleSubmit(() => {})}>
                        <TextFormInput control={control} name="email" containerClassName="mb-3" label="Email" id="email-id" placeholder="Enter your email" />
                        <div className="mb-1 text-center d-grid">
                          <Button className="btn btn-primary" type="submit">Reset
                            Password</Button>
                        </div>
                      </Form>
                    </div>
                    <p className="mt-3 text-muted text-center mb-0">Back to<Link to="/auth/sign-in" className="text-dark fw-bold ms-1">Sign In</Link></p>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </div>

    </>;
};
export default ResetPassword;