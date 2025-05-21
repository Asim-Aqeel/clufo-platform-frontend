import React from 'react';
import SellerDetails from './components/SellerDetails';
import SellerDataEdit from './components/SellerDataEdit';
import { Row } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';
const SellerEditPage = () => {
  return <>
      <PageTitle title="Seller Edit" subName='Seller' />
      <Row>
        <SellerDetails />
        <SellerDataEdit />
      </Row>
    </>;
};
export default SellerEditPage;