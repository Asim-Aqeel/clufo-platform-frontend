import { yupResolver } from '@hookform/resolvers/yup';
import Button from 'components/base/Button';
import { apiCall } from 'helpers/api';
import React from 'react';
import { Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';

const schema = yup.object().shape({
  password: yup.string().min(5, 'Password must be at least 5 characters').required('Password is required'),
  confirmPassword: yup.string().min(5, 'Password must be at least 5 characters').required('Password is required'),
});

const ResetPasswordForm = () => {
  const navigate = useNavigate();
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data: any) => {
    // TODO: Handle actual login logic
    const token = new URLSearchParams(window.location.search).get('token');
    try {
      const result = await apiCall(`/api/user/reset-password?token=${token}`, {
        method: 'POST',
        body: data,
      });

      if(result.data.status == "success") {
        toast.success("Password Reset Successfully");
        navigate('/')
      }
    } catch (error: any) {
      console.log('Error submitting:', error);
      toast.error(error?.message || 'An error occurred');
    }
  };

  return (
    <div className="text-center mb-6">
      <h4 className="text-body-highlight">Reset new password</h4>
      <p className="text-body-tertiary">Type your new password</p>
      <Form className="mt-5" onSubmit={handleSubmit(onSubmit)}>
        <Form.Control
          className="mb-2"
          id="password"
          type="password"
          placeholder="Type new password"
          {...register('password')}
        />
        <Form.Control
          className="mb-4"
          id="confirmPassword"
          type="password"
          placeholder="Cofirm new password"
          {...register('confirmPassword')}
        />
        <Button  type="submit" variant="primary" className="w-100">
          Set Password
        </Button>
      </Form>
    </div>
  );
};

export default ResetPasswordForm;
