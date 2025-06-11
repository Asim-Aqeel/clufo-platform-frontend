import AuthSplitLayout from 'layouts/AuthSplitLayout';
import bg from '../../assets/img/clufo/bacground_clufo.png';
import SignUpForm from 'components/modules/auth/SignUpForm';

const SignUp = () => {
  return (
    <AuthSplitLayout bg={bg}>
      <SignUpForm layout="split" />
    </AuthSplitLayout>
  );
};

export default SignUp;
