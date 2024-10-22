import React, { useEffect, useState } from 'react';
import { Typography, Box, Grid } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { GetCompanyLink, ManageCompanyLink } from '../config/CompanyProfileApi';
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField';
import GoBack from 'src/components/ui/GoBack';
import { urlPattern } from 'src/utils/urlValidation';

// URL validation regex

const SocialMedia = () => {
  const dispatch = useDispatch();
  const [updateData, setUpdateData] = useState(null);

  const { handleSubmit, control, setValue, watch, setError } = useForm({
    defaultValues: {
      terms_conditions: '',
      privacy_policy: '',
      about_us: '',
      tabebek_website: '',
      instagram: '',
      twitter: '',
      facebook: '',
      whatsaap: '',
      applyjob: '',
    },
  });

  const handleAddUpdate = (data) => {
    dispatch(ManageCompanyLink(data))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setUpdateData(null);
        }
      });
  };

  useEffect(() => {
    dispatch(GetCompanyLink())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setUpdateData(data?.data);
          setValue('about_us', data?.data?.about_us || '');
          setValue('terms_conditions', data?.data?.terms_conditions || '');
          setValue('privacy_policy', data?.data?.privacy_policy || '');
          setValue('facebook', data?.data?.facebook || '');
          setValue('instagram', data?.data?.instagram || '');
          setValue('privacy_policy', data?.data?.privacy_policy || '');
          setValue('tabebek_website', data?.data?.tabebek_website || '');
          setValue('twitter', data?.data?.twitter || '');
          setValue('whatsaap', data?.data?.whatsaap || '');
          setValue('applyjob', data?.data?.applyjob || '');
        }
      });
  }, []);

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate(data))}
        p={1}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <GoBack to="/company" />
            <HeadTitle>{t('social_media_links')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="terms_conditions"
            label={t('terms_and_conditions')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="privacy_policy"
            label={t('privacy_policy')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="about_us"
            label={t('about_us')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="tabebek_website"
            label={t('tabebek_website')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="instagram"
            label={t('instagram')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="twitter"
            label={t('twitter')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="facebook"
            label={t('facebook')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiPhoneNumberField
            label={t('whatsapp')}
            value={watch('whatsaap')}
            onChange={(newValue) => setValue('whatsaap', newValue)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="applyjob"
            label={t('apply_job')}
            required={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: urlPattern,
              },
            }}
          />
        </Grid>

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" type="submit" width="5.5rem" height="2.2rem" text={t('Save')} />
        </Grid>
      </Grid>
    </>
  );
};



export default SocialMedia;
