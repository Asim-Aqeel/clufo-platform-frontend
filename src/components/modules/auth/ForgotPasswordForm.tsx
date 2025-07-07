import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { yupResolver } from '@hookform/resolvers/yup';
import classNames from 'classnames';
import Button from 'components/base/Button';
import { apiCall } from 'helpers/api';
import { Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import * as yup from 'yup';

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
});
const ForgotPasswordForm = ({
  layout
}: {
  layout?: 'simple' | 'card' | 'split';
}) => {

    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm({ resolver: yupResolver(schema) });

      const onSubmit = async (data: any) => {
        console.log('=============')
    // TODO: Handle actual login logic
    try {
      const result = await apiCall('/api/user/forget-password', {
        method: 'POST',
        body: data,
      });
      if(result.data.status == "success"){
        toast.success("Reset Link Sent Successfully");
      }
    } catch (error: any) {
      console.log('Error submitting:', error);
      toast.error(error?.message || 'An error occurred');
    }
  };
  return (
    <div className={classNames({ 'px-xxl-5': !(layout === 'split') })}>
      <div
        className={classNames('text-center', { 'mb-6': !(layout === 'split') })}
      >
        <h4 className="text-body-highlight">Forgot your password?</h4>
        <p className="text-body-tertiary mb-5">
          Enter your email below and we will send <br className="d-sm-none" />
          you a reset link
        </p>
        <Form className="d-flex align-items-center mb-5" onSubmit={handleSubmit(onSubmit)}>
          <Form.Control
            type="email"
            id="email"
            className="flex-1"
            placeholder="Email"
            {...register('email')}
          />
          <Button
            type="submit"   
            variant="primary"
            className="ms-2"
            endIcon={<FontAwesomeIcon icon={faChevronRight} className="ms-2" />}
          >
            Send
          </Button>
        </Form>
        <Link to="#!" className="fs-9 fw-bold">
          Still having problems?
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
