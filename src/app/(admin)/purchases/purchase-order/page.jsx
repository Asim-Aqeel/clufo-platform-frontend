import React from 'react';
import PurchaseOrder from './components/PurchaseOrder';
import PurchaseList from './components/PurchaseList';
import PageTitle from '@/components/PageTitle';
const PurchaseOrderPage = () => {
  return <>
      <PageTitle title="Purchase Order" subName='Purchase' />
      <PurchaseOrder />
      <PurchaseList />
    </>;
};
export default PurchaseOrderPage;