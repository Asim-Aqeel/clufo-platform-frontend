import React, { useState } from 'react';
import { faKey, faUser, faEye, faEyeSlash, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from 'components/base/Button';
import AuthSocialButtons from 'components/common/AuthSocialButtons';
import { Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const SignUpForm = ({ layout }: { layout: 'simple' | 'card' | 'split' }) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data: any) => {
    console.log('Form Submitted:', data);
    // TODO: Handle actual login logic
  };

  return (
    <>
      <div className="mb-5">
        <h3 className="text-body-highlight mb-2">Join us today!</h3>
        <h2 className="text-body-highlight w-75">Stay signed in and, get special benefits.</h2>
      </div>

      <AuthSocialButtons title="Sign in" />

      {/* Error Block */}
      {(errors.email || errors.password) && (
        <div className="text-danger text-center mt-3 mb-1">
          {`*The password is wrong associate with email you entered`}
        </div>
      )}

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3 mt-6 text-start">
          <div className="form-icon-container position-relative">
            <Form.Control
              id="email"
              type="email"
              className="form-icon-input"
              placeholder="Enter Your Email"
              {...register('email')}
            />
            <FontAwesomeIcon icon={faUser} className="text-body fs-9 form-icon" />
          </div>
        </Form.Group>
        <Form.Group className="mb-3 mt-4 text-start">
          <div className="form-icon-container position-relative">
            <Form.Control
              id="email"
              type="email"
              className="form-icon-input"
              placeholder="Enter Your Email"
              {...register('email')}
            />
            <FontAwesomeIcon icon={faEnvelope} className="text-body fs-9 form-icon" />
          </div>
        </Form.Group>

        <Form.Group className="mb-5 mt-4 text-start">
          <div className="form-icon-container position-relative">
            <Form.Control
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="form-icon-input pe-5"
              placeholder="Password"
              {...register('password')}
            />
            <FontAwesomeIcon icon={faKey} className="text-body fs-9 form-icon" />
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              className="text-body fs-9 position-absolute end-0 top-50 translate-middle-y me-3"
              style={{ cursor: 'pointer' }}
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>
        </Form.Group>

        <Row className="flex-between-center mb-7">
          <Col xs="auto">
            <Form.Check className="d-flex min-h-auto mb-0 align-items-end ps-0" id="progress">
              <Form.Check type="switch" className="mb-0" />
              <Form.Check.Label className="mb-0 me-2 lh-1 text-body">I've read and agree with Terms & conditions and Privacy policy</Form.Check.Label>
            </Form.Check>
          </Col>
          
        </Row>

        <Button type="submit" variant="primary" style={{backgroundColor:"#5E29C9"}} color="#5E29C9" className="w-100 mb-3">
          Sign In
        </Button>
      </Form>

      <div className="text-center text-body">
        <Link to={`/pages/authentication/${layout}/sign-in`} className="fs-9 fw-bold text-body">
          Don’t want to reset? <strong>Sign In</strong>
        </Link>
      </div>
    </>
  );
};

export default SignUpForm;
