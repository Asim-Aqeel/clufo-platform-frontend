import React from 'react';
import GeneralSettings from './components/GeneralSettings';
import StoreSettings from './components/StoreSettings';
import LocalizationSettings from './components/LocalizationSettings';
import SettingsBoxs from './components/SettingsBoxs';
import CustomersSettings from './components/CustomersSettings';
import { Link } from 'react-router-dom';
import PageTitle from '@/components/PageTitle';
const SettingsPage = () => {
  return <>
      <PageTitle title="Settings" subName='Venton' />
      <GeneralSettings />
      <StoreSettings />
      <LocalizationSettings />
      <SettingsBoxs />
      <CustomersSettings />
      <div className="text-end">
        <Link to="" className="btn btn-danger">
          Cancel
        </Link>
        &nbsp;
        <Link to="" className="btn btn-success">
          Save Change
        </Link>
      </div>
    </>;
};
export default SettingsPage;