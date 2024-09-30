import React from 'react';
import Page from 'src/components/Page';
import NewApptDashboard from 'src/features/schedules/new-appointments';
// import AppointmentDashboard from 'src/features/schedules/pages/appointments/AppointmentDashboard';

const Appointments = () => {
  return (
    <>
      <Page title="Tabebek | Appointments">
        <NewApptDashboard />
      </Page>
      {/* <AppointmentDashboard /> */}
    </>
  );
};

export default Appointments;
