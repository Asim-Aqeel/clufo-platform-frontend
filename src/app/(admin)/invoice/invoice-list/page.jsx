import React from 'react';
import InvoiceCard from './components/InvoiceCard';
import InvoiceList from './components/InvoiceList';
import PageTitle from '@/components/PageTitle';
const InvoiceListPage = () => {
  return <>
      <PageTitle title="Invoices List" subName='Invoices' />
      <InvoiceCard />
      <InvoiceList />
    </>;
};
export default InvoiceListPage;