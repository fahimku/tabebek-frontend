import React, { useEffect, useRef, useState } from 'react';
import { Grid, MenuItem, TableCell, TableRow } from '@mui/material';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../../components/ui/DropDown';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import GoBack from 'src/components/ui/GoBack';

const AddupdateVendors = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      vendor_code: '',
      vendor_name: '',
      primary_contact_number: '',
      secondary_contact_number: '',
      primary_email_id: '',
      secondary_email_id: '',
      organization_name: '',
      website: '',
      tax_number: '',
      status: '',
      account_title: '',
      account_number: '',
      account_iban: '',
      account_swift_code: '',
      account_format: '',
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(GetSingleVendor(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('vendor_code', data?.vendor_code);
          setValue('vendor_name', data?.vendor_name);
          setValue('primary_contact_number', data?.primary_contact_number);
          setValue('secondary_contact_number', data?.secondary_contact_number);
          setValue('primary_email_id', data?.primary_email_id);
          setValue('secondary_email_id', data?.secondary_email_id);
          setValue('organization_name', data?.organization_name);
          setValue('website', data?.website);
          setValue('tax_number', data?.tax_number);
          setValue('status', data?.status);
          setValue('account_title', data?.account_title);
          setValue('account_number', data?.account_number);
          setValue('account_iban', data?.account_iban);
          setValue('account_swift_code', data?.account_swift_code);
          setValue('account_format', data?.account_format);
        });
    } else {
      if (cleanUp.current) {
        cleanUp.current = false;
        dispatch(RandomGeneratedCode('purchase_vendor'))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('vendor_code', data?.code);
          });
      }
    }
  }, []);

  const handleAddUpdate = () => {
    const obj = {
      id,
      body: {
        vendor_code: watch('vendor_code'),
        vendor_name: watch('vendor_name'),
        primary_contact_number: watch('primary_contact_number'),
        secondary_contact_number: watch('secondary_contact_number'),
        primary_email_id: watch('primary_email_id'),
        secondary_email_id: watch('secondary_email_id'),
        organization_name: watch('organization_name'),
        website: watch('website'),
        tax_number: watch('tax_number'),
        status: watch('status'),
        account_title: watch('account_title'),
        account_number: watch('account_number'),
        account_iban: watch('account_iban'),
        account_swift_code: watch('account_swift_code'),
        account_format: watch('account_format'),
      },
    };
    if (id) {
      dispatch(UpdateVendors(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/vendors');
          }
        });
    } else {
      dispatch(AddVendors(obj?.body))
        .unwrap()
        .then(({ data }) => {
          console.log(data);
          if (data?.success) {
            navigate('/vendors');
          }
        });
    }
  };

  return (
    <>
      <Grid container spacing={2} marginBottom>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} marginBottom>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  <GoBack to="/vendors" />
                  {id ? t('update vendor') : t('add vendor')}
                </HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="vendor_code"
                label={t('vendor code')}
                required={false}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="vendor_name"
                label={t('vendor name')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="primary_contact_number"
                label={t('primary contact number')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="secondary_contact_number"
                label={t('secondary contact number')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="primary_email_id"
                label={t('primary email id')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="secondary_email_id"
                label={t('secondary email id')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="organization_name"
                label={t('organization name')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="website"
                label={t('website link')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="tax_number"
                label={t('tax number')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="status"
                label={t('status')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('bank details')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_title"
                label={t('account title')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_number"
                label={t('account number')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_iban"
                label={t('iban')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_swift_code"
                label={t('swift')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_format"
                label={t('account format')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            type="button"
            variant="contained"
            text={id ? 'update' : 'Add'}
            onClick={() => handleAddUpdate()}
          />
        </Grid>
        <Grid item xs={6}>
          {id && <GeneralDocuments type="purchase_vendor_document" />}
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdateVendors;
