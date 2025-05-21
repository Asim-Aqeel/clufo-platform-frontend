import React from 'react';
import ReceivedOrdersDetails from './components/ReceivedOrdersDetails';
import ReceivedOrderData from './components/ReceivedOrderData';
import PageTitle from '@/components/PageTitle';
const ReceivedOrdersPage = () => {
  return <>
      <PageTitle title="Received Orders" subName='Inventory' />
      <ReceivedOrdersDetails />
      <ReceivedOrderData />
    </>;
};
export default ReceivedOrdersPage;