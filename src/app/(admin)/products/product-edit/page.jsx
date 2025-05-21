import React from 'react';
import { Row } from 'react-bootstrap';
import ProductDetails from './components/ProductDetails';
import AddProduct from './components/AddProduct';
import PageTitle from '@/components/PageTitle';
const ProductEditPage = () => {
  return <>
      <PageTitle title="Product Edit" subName='Product' />
      <Row>
        <ProductDetails />
        <AddProduct />
      </Row>
    </>;
};
export default ProductEditPage;