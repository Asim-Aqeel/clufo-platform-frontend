import React from 'react';
import OrderCartData from './components/OrderCartData';
import { Row } from 'react-bootstrap';
import OrderSummary from './components/OrderSummary';
import PageTitle from '@/components/PageTitle';
const OrderCartPage = () => {
  return <>
      <PageTitle title="Order Cart" subName='Order' />
      <Row>
        <OrderCartData />
        <OrderSummary />
      </Row>
    </>;
};
export default OrderCartPage;