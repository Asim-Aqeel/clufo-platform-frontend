import React from 'react';
import ProfileMain from './components/ProfileMain';
import ProfileAbout from './components/ProfileAbout';
import PopularProfile from './components/PopularProfile';
import PageTitle from '@/components/PageTitle';
const ProfilePage = () => {
  return <>
      <PageTitle title="Profile" subName='pages' />
      <ProfileMain />
      <ProfileAbout />
      <PopularProfile />
    </>;
};
export default ProfilePage;