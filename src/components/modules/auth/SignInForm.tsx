import React, { useState } from 'react';
import { faKey, faUser, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from 'components/base/Button';
import AuthSocialButtons from 'components/common/AuthSocialButtons';
import { Col, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { apiCall } from 'helpers/api';
import toast from "react-hot-toast";

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(5, 'Password must be at least 5 characters').required('Password is required'),
});

const SignInForm = ({ layout }: { layout: 'simple' | 'card' | 'split' }) => {
  const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data: any) => {
    console.log('Form Submitted:', data);
    // TODO: Handle actual login logic
    try {
      const result = await apiCall('/api/user/login', {
        method: 'POST',
        body: data,
      });

      console.log('Success:', result);
      if(result.token) {
        localStorage.setItem('token', result.token); // Assuming the API returns a token
        localStorage.setItem('user', JSON.stringify(result.user)); // Assuming the API returns a token

        if(!result.user?.super_admin){
          navigate('/pages/members')
        }else{
          navigate('/clubs')
        }
        toast.success("Successfully logged in");
      }
    } catch (error: any) {
      console.log('Error submitting:', error);
      toast.error(error?.message || 'An error occurred during login');
    }
  };

  return (
    <>
      <div className="mb-5">
        <h3 className="text-body-highlight mb-2">Join us today!</h3>
        <h2 className="text-body-highlight w-75">Stay signed in and, get special benefits.</h2>
      </div>

      <AuthSocialButtons title="Sign in" />

      {/* Error Block */}
      {(errors.email || errors.password) &&(
        <div className="text-danger text-center mt-3 mb-1">
          {errors?.password ? errors?.password?.message : errors?.email?.message}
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

        <Form.Group className="mb-5 mt-5 text-start">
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
              <Form.Check.Label className="mb-0 me-2 lh-1 text-body">Remember Me</Form.Check.Label>
            </Form.Check>
          </Col>
          <Col xs="auto">
            <Link
              to={`/pages/authentication/${layout}/forgot-password`}
              className="fs-9 fw-semibold text-body text-decoration-underline"
            >
              Forgot Password?
            </Link>
          </Col>
        </Row>

        <Button type="submit" variant="primary" style={{backgroundColor:"#5E29C9"}} color="#5E29C9" className="w-100 mb-3">
          Sign In
        </Button>
      </Form>

      <div className="text-center text-body">
        <Link to={`/club/registration`} className="fs-9 fw-bold text-body">
          Don’t have an account? <strong>Sign Up</strong>
        </Link>
      </div>
    </>
  );
};

export default SignInForm;
