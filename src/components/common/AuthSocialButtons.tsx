import { faFacebook, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Button from 'components/base/Button';
import React from 'react';

const AuthSocialButtons = ({ title }: { title: string }) => {
  return (
    <>
    <div className='d-flex justify-content-between'>
    
    <Button
  variant="phoenix-secondary"
  className="w-100 m-1 border border-dark"
  startIcon={
    <FontAwesomeIcon
      icon={faFacebook}
      className="text-primary me-2 fs-9"
    />
  }
>
  {title} with facebook
</Button>
<Button
  variant="phoenix-secondary"
  className="w-100 m-1 border border-dark"
  startIcon={
    <FontAwesomeIcon icon={faGoogle} className="text-danger me-2 fs-9" />
  }
>
  {title} with google
</Button>

    </div>
      
    </>
  );
};

export default AuthSocialButtons;
