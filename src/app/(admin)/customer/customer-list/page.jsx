import React from 'react';
import CustomerDataCard from './components/CustomerDataCard';
import CustomerDataList from './components/CustomerDataList';
import PageTitle from '@/components/PageTitle';
const CustomerPage = () => {
  return <>
      <PageTitle title="Customer List" subName='Customer' />
      <CustomerDataCard />
      <CustomerDataList />
    </>;
};
export default CustomerPage;