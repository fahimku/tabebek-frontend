import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { CreateIntegerationZATCA, ZatcaOnboardingView, ZatcaWithOnBoarding } from '../../config/IntegerationTabebekApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

// email: 'waheed@eradah-pt.com',
// company_name: 'Specialized Technology Solutions',
// organisation_unit_name: 'Specialized Technology Solutions',
// organisation_name: 'Specialized Technology Solutions',
// egs_serial_number: '1-SDSA|2-FGDS|3-SDFG',
// vat_number: '311635180600003',
// invoice_type: '0100',
// register_address: 'Alwaha, Othman Ibn Affan Street, disctrict, Othman bin, Dammam 32254',
// auth_otp: '674285',
// business_category: 'Technology Solutions',

const AddUpdateZATCAOnboarding = () => {
  const dispatch = useDispatch();
  const { control, reset, setValue, watch, handleSubmit } = useForm({
    defaultValues: {
      portal: '',
      email: '',
      company_name: '',
      organisation_unit_name: '',
      organisation_name: '',
      egs_serial_number: '',
      vat_number: '',
      invoice_type: '',
      register_address: '',
      auth_otp: '',
      business_category: '',
    },
  });

  const [isChanged, setIsChanged] = useState(false); // Track if the form has been modified

  useEffect(() => {
    dispatch(ZatcaOnboardingView())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          console.log({ newObj });
          setValue('portal', newObj?.portal);
          setValue('email', newObj?.email);
          setValue('company_name', newObj?.company_name);
          setValue('organisation_unit_name', newObj?.organisation_unit_name);
          setValue('organisation_name', newObj?.organisation_name);
          setValue('egs_serial_number', newObj?.egs_serial_number);
          setValue('vat_number', newObj?.vat_number);
          setValue('invoice_type', newObj?.invoice_type);
          setValue('register_address', newObj?.register_address);
          setValue('auth_otp', newObj?.auth_otp);
          setValue('business_category', newObj?.business_category);
          setValue('portal', newObj?.portal);
        }
      });
  }, []);

  const handleZatacSubmit = async (data) => {
    dispatch(CreateIntegerationZATCA(data)).then(() => {
      dispatch(ZatcaOnboardingView());
    });
  };

  const handleOnBoarding = () => {
    const body = {
      portal: watch('portal'),
      email: watch('email'),
      company_name: watch('company_name'),
      organisation_unit_name: watch('organisation_unit_name'),
      organisation_name: watch('organisation_name'),
      egs_serial_number: watch('egs_serial_number'),
      vat_number: watch('vat_number'),
      invoice_type: watch('invoice_type'),
      register_address: watch('register_address'),
      auth_otp: watch('auth_otp'),
      business_category: watch('business_category'),
    };

    dispatch(ZatcaWithOnBoarding(body)).then(() => {
      dispatch(ZatcaOnboardingView());
      setIsChanged(false);
    });
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} xl={8}>
          <Grid
            container
            spacing={2}
            component={'form'}
            noValidate
            onSubmit={handleSubmit((data) => handleZatacSubmit(data))}
          >
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('on_boarding')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="portal"
                label={t('boarding_type')}
                placeholder={t('choose')}
                isRequired={true}
                disableClearable={true}
                isOptionEqualToValue={(option, value) => option === value}
                list={portalList}
                changehandler={(newValue) => setIsChanged(true)}
                getOptionLabel={(option) => option}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                label={t('email')}
                name="email"
                isRequired={true}
                control={control}
                changehandler={(newValue) => setIsChanged(true)}
                rules={{
                  required: true,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: t('invalid_email'),
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="company_name"
                label={t('company_name')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="organisation_unit_name"
                label={t('organization_unit_name')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="organisation_name"
                label={t('org_name')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="egs_serial_number"
                label={t('egs_serial_number')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="vat_number"
                label={t('vat_number')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="invoice_type"
                label={t('invoice_type')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="auth_otp"
                label={t('auth_otp')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="business_category"
                label={t('business_category')}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={6} md={6}>
              <MuiTextField
                name="register_address"
                label={t('register_address')}
                changehandler={(newValue) => setIsChanged(true)}
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn
                variant="contained"
                type="button"
                text={t('on_boarding')}
                disabled={!isChanged}
                onClick={() => handleOnBoarding()}
              />
              <MuiSubmitBtn variant="contained" disabled={!isChanged} text={t('save')} />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateZATCAOnboarding;
const portalList = ['developer-portal', 'simulation', 'core'];
