import React, { useEffect, useState } from 'react';
import { Box, MenuItem, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import { DeletePackage, GetPackages } from '../../../../Inventory/pages/packages/config/PackagesApi';

import PayerPackagesMain from './user-package-permissions/PayerPackagesMain';

const InsurancePackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector((state) => state.InsuranceSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [packageType, setPackageType] = useState('Active');

  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: packageType,
    search: '',
    insurance_credit_id: id || viewSingleInsuranceCompany?.id,
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePackage({
          actionId,
          type: packageType === 'Active' ? 'delete' : 'forceDelete',
        })
      ).then(() => {
        dispatch(GetPackages(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  return (
    <>
      <Box mt={3}>
        <PayerPackagesMain />
      </Box>
    </>
  );
};

export default InsurancePackages;
