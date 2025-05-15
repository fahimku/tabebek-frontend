import React, { useEffect, useState } from 'react';
import PackagesSideModal from './PackagesSideModal';
import SelectedActivePackagesTable from './selected-package-active-table/SelectedActivePackagesTable';
import SelectedArchivedPackagesTable from './selected-package-archived-table/SelectedArchivedPackagesTable';
import { useSelector } from 'react-redux';
import { Autocomplete, Box, Grid, TextField } from '@mui/material';
import { use } from 'i18next';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { AssignInsuranceCreditorPackages } from '../../config/InsuranceApi';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { InsuranceCreditorPackages } from '../../config/InsuranceApi';

const PayerPackagesMain = () => {
  const [insurancePackageType, setInsurancePackageType] = useState('Active');
  const { insuranceArchivedPackagesList, insuranceActivePackagesList } = useSelector((state) => state.InsuranceSlice);
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({});
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector((state) => state.InsuranceSlice);

  const options = [
    {
      label: `${t('Active')} (${(insuranceActivePackagesList && insuranceActivePackagesList.length) || 0})`,
      value: 'Active',
    },
    {
      label: `${t('Archived')} (${(insuranceArchivedPackagesList && insuranceArchivedPackagesList.length) || 0})`,
      value: 'Archived',
    },
  ];
  const handleAddUpdate = () => {
    const cArr = [...insuranceActivePackagesList, ...insuranceArchivedPackagesList];
    console.log({ insuranceActivePackagesList, insuranceArchivedPackagesList });
    const body = {
      insurance_credit_id: id || viewSingleInsuranceCompany?.id,
      packages: cArr?.map((val) => {
        let disc = 0;
        let discountAmount = 0;
        let netAmount = 0;
        val?.services.map((value) => {
          disc += value?.discount;
          discountAmount += value?.discount_amount;
          netAmount += value?.net_amount;
        });
        return {
          ...val,
          other_code: val?.nphies_code || '',
          discount: disc,
          discount_amount: discountAmount,
          net_amount: netAmount,
        };
      }),
    };

    dispatch(AssignInsuranceCreditorPackages(body))
      .unwrap()
      .then(({ data }) => {});
  };

  useEffect(() => {
    dispatch(InsuranceCreditorPackages(id || viewSingleInsuranceCompany?.id));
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
          <PackagesSideModal isShowButton={insurancePackageType === 'Active'} />
          <Box display={'flex'} justifyContent={'flex-end'}>
            <MuiSubmitBtn marginLeft={'0px'} variant="contained" text={t('save')} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default PayerPackagesMain;
