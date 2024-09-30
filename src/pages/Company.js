import React from 'react';
import ProfileView from '../features/comapny-profile/components/ProfileView';
import Page from 'src/components/Page';

const Company = () => {
  return (
    <>
      {/* <MuiBreadCrumbs endpoint="Organization Profile" /> */}
      <Page title="Tabebek | Organization">
        <ProfileView />
      </Page>
    </>
  );
};

export default Company;
