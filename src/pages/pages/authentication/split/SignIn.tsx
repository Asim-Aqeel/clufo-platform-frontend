import AuthSplitLayout from 'layouts/AuthSplitLayout';
import bacground_clufo from 'assets/img/clufo/bacground_clufo.png';
import React from 'react';
import SignInForm from 'components/modules/auth/SignInForm';

const SignIn = () => {
  return (
    <AuthSplitLayout bg={bacground_clufo}>
      <SignInForm layout="split" />
    </AuthSplitLayout>
  );
};

export default SignIn;
