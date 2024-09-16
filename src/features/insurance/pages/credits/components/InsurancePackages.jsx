import React, { useEffect, useState } from 'react';
import { Box, MenuItem, TableCell, TableRow, ToggleButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import MuiToggle from '../../../../../components/ui/MuiToggle';
import AddUpdateInsurancePackageModal from './AddUpdateInsurancePackageModal';
import {
  DeletePackage,
  GetPackages,
  RestorePackageSoftDelete,
} from '../../../../Inventory/pages/packages/config/PackagesApi';
import MuiTable from '../../../../../components/ui/MuiTable';
import MuiPagination from '../../../../../components/form/MuiPagination';
import NoData from '../../../../../components/ui/NoData';
import MuiModal from '../../../../../components/ui/MuiModal';
import DropDown from '../../../../../components/ui/DropDown';
import { ExportFile } from '../../../../../services/shared/SharedApi';
import ImportModal from '../../../../../components/ui/ImportModal';
import PayerPackagesMain from './user-package-permissions/PayerPackagesMain';

const InsurancePackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector((state) => state.InsuranceSlice);
  const { packagesList } = useSelector((state) => state.PackagesSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [packageType, setPackageType] = useState('Active');
  const [updateId, setUpdateId] = useState('');
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [insuranceMenu, setInsuranceMenu] = useState(null);
  const [openselectPackage, setOpenselectPackage] = useState(false);
  const [show1, setShow1] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: packageType,
    search: '',
    insurance_credit_id: id || viewSingleInsuranceCompany?.id,
  };

  // useEffect(() => {
  //   dispatch(GetPackages(body));
  // }, [packageType, openselectPackage]);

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
    <Box mt={3}>
      <PayerPackagesMain />
    </Box>
  );
};

export default InsurancePackages;

const Titles = [
  'package_code',
  'other_code',
  'package_desc',
  'start_date',
  'end_date',
  'classification',
  'price',
  'action',
];
