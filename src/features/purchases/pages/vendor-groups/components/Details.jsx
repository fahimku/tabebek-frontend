import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const VendorDetails = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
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
      <Grid container spacing={2} marginBottom component={'form'} noValidate onSubmit={handleSubmit((data) => handleAddUpdate())}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} marginBottom>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Vendor details')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="vendor_code"
                label={t('Vendor Code')}
                isRequired={true}
                disabled={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="vendor_name"
                label={t('Vendor Name')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="primary_contact_number"
                label={t('Primary Contact Number')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="secondary_contact_number"
                label={t('Secondary Contact Number')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="primary_email_id"
                label={t('Primary Email Id')}
                isRequired={true}
                changehandler={() => setIsDraft(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="secondary_email_id"
                label={t('Secondary Email Id')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="organization_name"
                label={t('Organization Name')}
                required={false}
                changehandler={() => setIsDraft(true)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="website"
                label={t('Website Link')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="tax_number"
                label={t('Tax Number')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="status"
                label={t('Status')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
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
                label={t('Account Title')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_number"
                label={t('Account Number')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_iban"
                label={t('IBAN')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_swift_code"
                label={t('Swift')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={6} xl={3}>
              <MuiTextField
                name="account_Format"
                label={t('Account Format')}
                required={false}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
        {id && (
          <Grid item xs={6}>
            <GeneralDocuments type="purchase_vendor_document" />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default VendorDetails;
