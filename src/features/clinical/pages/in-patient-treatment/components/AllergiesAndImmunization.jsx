import React from 'react';
import AddUpdateAllergies from './utils/AddUpdateAllergies';
import { useState } from 'react';

const AllergiesAndImmunization = ({ setIsDraft, disabledStatus }) => {
  const [loading, setLoading] = useState(false);

  return (
    <AddUpdateAllergies
      loading={loading}
      setLoading={setLoading}
      setIsDraft={setIsDraft}
      disabledStatus={disabledStatus}
    />
  );
};

export default AllergiesAndImmunization;
