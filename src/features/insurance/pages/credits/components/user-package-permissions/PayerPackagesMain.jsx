import React, { useEffect, useState } from 'react';
import UserRolePackagesSideModal from './UserRolePackagesSideModal';
import SelectedActivePackagesTable from './selected-package-active-table/SelectedActivePackagesTable';
import SelectedArchivedPackagesTable from './selected-package-archived-table/SelectedArchivedPackagesTable';
import { useSelector } from 'react-redux';
import { Autocomplete, Box, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { AssignCreditCreditorPackages, AssignInsuranceCreditorPackages } from '../../config/CreditApi';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { InsuranceCreditorPackages } from '../../config/CreditApi';

const PayerPackagesMain = () => {
  const [insurancePackageType, setInsurancePackageType] = useState('Active');
  const { creditArchivedPackagesList, creditActivePackagesList } = useSelector((state) => state.CreditSlice);
  const dispatch = useDispatch();
  const { handleSubmit } = useForm({});
  const { id } = useParams();

  const options = [
    {
      label: `${t('Active')} (${(creditActivePackagesList && creditActivePackagesList.length) || 0})`,
      value: 'Active',
    },
    {
      label: `${t('Archived')} (${(creditArchivedPackagesList && creditArchivedPackagesList.length) || 0})`,
      value: 'Archived',
    },
  ];
  const handleAddUpdate = () => {
    const body = {
      insurance_credit_id: id,
      packages: [...creditActivePackagesList, ...creditArchivedPackagesList].map(({ status, ...val }) => {
        console.log('status, ...val', status, val);
        let disc = 0;
        let discountAmount = 0;
        let netAmount = 0;
        val.services.map((value) => {
          disc += value?.discount;
          discountAmount += value?.discount_amount;
          netAmount += value?.net_amount;
        });
        return {
          ...val,
          status,
          other_code: val.nphies_code,
          discount: disc,
          discount_amount: discountAmount,
          net_amount: netAmount,
        };
      }),
    };
    dispatch(AssignCreditCreditorPackages(body))
      .unwrap()
      .then(({ data }) => {});
  };

  useEffect(() => {
    dispatch(InsuranceCreditorPackages(id));
  }, []);

  return (
    <>
      <Grid container spacing={2} component={'form'} noValidate onSubmit={handleSubmit((data) => handleAddUpdate())}>
        <Grid item xs={6} md={3}>
          <Autocomplete
            options={options}
            disableClearable
            size="small"
            fullWidth
            sx={{ mb: 2 }}
            getOptionLabel={(option) => option.label}
            value={options.find((option) => option.value === insurancePackageType)}
            onChange={(_, { value }) => setInsurancePackageType(value)}
            renderInput={(params) => <TextField size="small" focused {...params} label="" variant="outlined" />}
          />
        </Grid>
        <Grid item xs={12}>
          {insurancePackageType === 'Active' ? <SelectedActivePackagesTable /> : <SelectedArchivedPackagesTable />}
          <UserRolePackagesSideModal isShowButton={insurancePackageType === 'Active'} />
          <Box display={'flex'} justifyContent={'flex-end'} mt={insurancePackageType === 'Active' ? 0 : 1}>
            <MuiSubmitBtn marginLeft={'0px'} variant="contained" text={t('save')} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default PayerPackagesMain;
