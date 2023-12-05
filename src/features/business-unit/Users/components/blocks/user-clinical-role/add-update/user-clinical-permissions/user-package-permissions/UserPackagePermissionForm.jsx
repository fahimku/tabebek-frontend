import React from 'react';
import UserRolePackagesSideModal from './UserRolePackagesSideModal';
import SelectedPackagesTable from './selected-package-table/SelectedPackagesTable';
import { useSelector } from 'react-redux';

const UserPackagePermissionForm = () => {
  const { selectedRolePackages, selectedBU } = useSelector((state) => state.UsersSlice);
  // console.log(selectedRolePackages);
  return (
    <>
      {selectedBU && <UserRolePackagesSideModal />}
      <SelectedPackagesTable tableData={selectedRolePackages} />
    </>
  );
};

export default UserPackagePermissionForm;
