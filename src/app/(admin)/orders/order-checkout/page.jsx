import React from 'react';
import CheckoutForm from './components/CheckoutForm';
import PageTitle from '@/components/PageTitle';
const CheckoutPage = () => {
  return <>
      <PageTitle title="Order Checkout" subName='Order' />
      <CheckoutForm />
    </>;
};
export default CheckoutPage;