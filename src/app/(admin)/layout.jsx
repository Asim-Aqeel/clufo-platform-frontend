import Footer from '@/components/layout/Footer';
import TopBar from '@/components/layout/TopBar/page';
import VerticalNavigationBarPage from '@/components/layout/VerticalNavigationBar/page';
import React from 'react';
const layout = ({
  children
}) => {
  return <>
      <div className="wrapper">
        <TopBar />
        <VerticalNavigationBarPage />
        <div className="page-content">
          <div className="container-fluid">
            {children}
          </div>
          <Footer />
        </div>
      </div>
    </>;
};
export default layout;