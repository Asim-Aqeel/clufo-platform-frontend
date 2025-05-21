import React from 'react';
import PermissionsCard from './components/PermissionsCard';
import PermissionsList from './components/PermissionsList';
import PageTitle from '@/components/PageTitle';
const PermissionsPage = () => {
  return <>
      <PageTitle title="Permissions" subName='Users' />
      <PermissionsCard />
      <PermissionsList />
    </>;
};
export default PermissionsPage;