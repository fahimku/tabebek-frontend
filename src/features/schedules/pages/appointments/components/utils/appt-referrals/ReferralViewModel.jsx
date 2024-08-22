import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';

import { t } from 'i18next';
import { useDispatch } from 'react-redux';

import { useForm } from 'react-hook-form';

import MuiDialog from 'src/components/form/MuiDialog';

import MuiTextField from 'src/components/form/MuiTextField';

import { GetRefrralServiceOrder } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';

import moment from 'moment';
import ServicesAndPackagesTbl from './ServicesAndPackagesTbl';

const ReferralViewModel = ({ open, setOpen, row }) => {
  console.log(' open, setOpen, row ', open, row);
  const [data, setData] = useState(null);
  const dispatch = useDispatch();

  const { handleSubmit } = useForm({
    defaultValues: {
      vendor_name: '',
      vendor_group: '',
      vendor_type: '',
      status: '',
      primary_email_id: '',
      primary_mobile1_no: '',
      city: '',
      country: '',
      state: '',
      zip_code: '',
      address_1: '',
      address_2: '',
    },
  });

  useEffect(() => {
    dispatch(GetRefrralServiceOrder(row.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setData(data?.data);
        }
      });
  }, []);

  return (
    <>
      <MuiDialog
        title={'Referrals Details'}
        open={open}
        close={() => {
          setOpen(!open);
        }}
        text2={t('save')}
        size="lg"
      >
        <Grid
          container
          spacing={2}
          mt={0.5}
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdate())}
        >
          <Grid item xs={12} sm={6}>
            <MuiTextField
              disabled
              label={t('From practitioner')}
              inputValue={data && data?.from_staff_information?.name}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField disabled label={t('To practitioner')} inputValue={data && data?.to_staff_information?.name} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              disabled
              label={t('From Business Unit')}
              inputValue={data && data?.from_business_unit_information?.name}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              disabled
              label={t('To Business Unit')}
              inputValue={data && data?.to_business_unit_information?.name}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField disabled label={t('Speciality')} inputValue={data && data?.speciality_information?.name} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              disabled
              label={t('Sub Speciality')}
              inputValue={data && data?.sub_speciality_information?.name}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              disabled
              label={t('Patient')}
              inputValue={
                data &&
                `${data?.patient_information?.patient_mrn || ''} - ${data?.patient_information?.first_name} ${data?.patient_information?.family_name} `
              }
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MuiTextField
              disabled
              label={t('Referral Date')}
              inputValue={data && moment(data?.referral_date).format('DD-MM-YYYY')}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MuiTextField disabled label={t('Status')} inputValue={data && data?.status} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MuiTextField disabled label={t('Bill Type')} inputValue={data && data?.bill_type} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField multiline rows={3} disabled label={t('Note')} inputValue={data && data?.note} />
          </Grid>
          <Grid item xs={12}>
            <ServicesAndPackagesTbl
              billType={data && data?.bill_type}
              referralServicesAndPackages={[...((data && data?.packages) || []), ...((data && data?.services) || [])]}
              country_id={data && data?.patient_information?.country_id}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ReferralViewModel;
