import React from 'react';
import SellerAddDetails from './components/SellerAddDetails';
import SellerAddData from './components/SellerAddData';
import { Row } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';
const SellerAddPage = () => {
  return <>
      <PageTitle title="Seller Add" subName='Seller' />
      <Row>
        <SellerAddDetails />
        <SellerAddData />
      </Row>
    </>;
};
export default SellerAddPage;