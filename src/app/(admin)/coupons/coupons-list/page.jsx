import React from 'react';
import CouponsBoxs from './components/CouponsBoxs';
import CouponsDataList from './components/CouponsDataList';
import PageTitle from '@/components/PageTitle';
const CouponsListPage = () => {
  return <>
      <PageTitle title="Coupons List" subName='Coupons' />
      <CouponsBoxs />
      <CouponsDataList />
    </>;
};
export default CouponsListPage;