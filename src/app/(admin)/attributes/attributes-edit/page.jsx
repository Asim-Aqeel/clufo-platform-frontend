import React from 'react';
import EditForm from './components/EditForm';
import PageTitle from '@/components/PageTitle';
const page = () => {
  return <>
      <PageTitle title="Attribute Edit" subName='Attribute' />
      <EditForm />
    </>;
};
export default page;