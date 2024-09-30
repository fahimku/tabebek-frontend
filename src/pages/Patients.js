import React from 'react';
import PatientMain from '../features/patients/PatientMain';
import Page from 'src/components/Page';

const Patients = () => {
  return (
    <main>
      <Page title="Tabebek | Patients">
        <PatientMain />
      </Page>
    </main>
  );
};

export default Patients;
