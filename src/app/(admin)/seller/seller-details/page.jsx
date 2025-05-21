import React from 'react';
import SellerDetails from './components/SellerDetails';
import SellerChat from './components/SellerChat';
import LatestProduct from './components/LatestProduct';
import PageTitle from '@/components/PageTitle';
const SellerDetailsPage = () => {
  return <>
      <PageTitle title="Seller Details" subName='Seller' />
      <SellerDetails />
      <SellerChat />
      <LatestProduct />
    </>;
};
export default SellerDetailsPage;