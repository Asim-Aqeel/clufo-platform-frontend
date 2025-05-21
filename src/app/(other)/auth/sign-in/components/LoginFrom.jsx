import TextFormInput from '@/components/form/TextFormInput';
import { Link } from 'react-router-dom';
import { Button, Form, FormCheck } from 'react-bootstrap';
import useSignIn from './useSignIn';
import PasswordFormInput from '@/components/form/PasswordFormInput';
const LoginFrom = () => {
  const {
    loading,
    login,
    control
  } = useSignIn();
  return <>
      <Form className="authentication-form" onSubmit={login}>
        <TextFormInput control={control} name="email" containerClassName="mb-3" label="Email" id="email-id" placeholder="Enter your email" />
        <PasswordFormInput control={control} name="password" containerClassName="mb-3" placeholder="Enter your password" id="password-id" label={<>
              <Link to="/auth/reset-pass" className="float-end text-muted text-unline-dashed ms-1">
                Reset password
              </Link>
              <label className="form-label" htmlFor="example-password">
                Password
              </label>
            </>} />
        <div className="mb-3">

          <FormCheck label="Remember me" id="sign-in" />
        </div>
        <div className="mb-1 text-center d-grid">
          <Button className="btn btn-soft-primary" disabled={loading} type="submit">Sign
            In</Button>
        </div>
      </Form>
    </>;
};
export default LoginFrom;