import React from 'react';
import { Outlet } from 'react-router-dom';
import DashboardLayout from 'src/patient-portal/dashboard';

const PatientPortalOutlet = () => (
  <main>
    <DashboardLayout child={<Outlet />} />
  </main>
);

export default PatientPortalOutlet;
