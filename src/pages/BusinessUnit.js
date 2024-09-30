import React from 'react';
import BusinessUnitListing from '../features/business-unit/business-unit-profile/components/BusinessUnitListing';
import Page from 'src/components/Page';

const BusinessUnit = () => {
  return (
    <>
      <Page title="Tabebek | Business Unit">
        <BusinessUnitListing />
      </Page>
    </>
  );
};

export default BusinessUnit;
