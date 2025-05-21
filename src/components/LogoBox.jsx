import React from 'react';
import logoSm from '@/assets/images/logo-sm.png';
import logoDark from '@/assets/images/logo-dark.png';
// import logoLight from '@/assets/images/logo-light.png';
import mainLogo from '@/assets/images/mainLogo.png';
const LogoBox = () => {
  return <div className="logo-box">
      <a href="/" className="logo-dark">
        <img src={logoSm} className="logo-sm" width={21} height={24} alt="logo sm" />
        <img src={mainLogo} width={111} height={24} className="logo-lg" alt="logo dark" />
      </a>
      <a href="/" className="logo-light">
        {/* <img src={logoSm} className="logo-sm" width={21} height={24} alt="logo sm" /> */}
        <img src={mainLogo} className="logo-lg" width={111} height={24} alt="logo light" />
      </a>
    </div>;
};
export default LogoBox;