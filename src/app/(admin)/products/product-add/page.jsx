import React from 'react';
import { Row } from 'react-bootstrap';
import ProductDetails from './components/ProductDetails';
import AddProduct from './components/AddProduct';
import PageTitle from '@/components/PageTitle';
const ProductAddPage = () => {
  return <>
      <PageTitle title="Create Product" subName='Product' />
      <Row>
        <ProductDetails />
        <AddProduct />
      </Row>
    </>;
};
export default ProductAddPage;