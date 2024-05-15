import React from 'react';
import { useSelector } from 'react-redux';
import UserRoleServicesSideModal from './UserRoleServicesSideModal';
import SelectedServicesTable from './SelectedServicesTable';

const   UserServicePermissionForm = () => {
  const { selectedRoleServices, selectedBU } = useSelector((state) => state.UsersSlice);

  return (
    <>
      {selectedBU?.id && <UserRoleServicesSideModal />}
      <SelectedServicesTable tableData={selectedRoleServices} />
    </>
  );
};

export default UserServicePermissionForm;
