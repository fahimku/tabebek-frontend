import React from 'react';
import DashboardMain from '../features/dashboard/DashboardMain';
import Page from 'src/components/Page';
import { useSelector } from 'react-redux';

const Dashboard = () => {
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  
  return (
    <>
      <Page title="Tabebek | Dashboard">
        {roleHasPermissionList &&
          <DashboardMain />
        }
      </Page>
    </>
  );
};

export default Dashboard;
