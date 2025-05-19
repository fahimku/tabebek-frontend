import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { IntegrationList, SaveIntegration } from '../../config/IntegerationTabebekApi';
import CustomSwitch from 'src/components/form/CustomSwitch';

const AddUpdateNphies = () => {
  const dispatch = useDispatch();
  const { control, reset, setValue, watch, handleSubmit } = useForm({
    defaultValues: {
      Username: '',
      Authorization: '',
      URL: '',
      status: false,
    },
  });

  const [isChanged, setIsChanged] = useState(false); // Track if the form has been modified
  const body = {
    keyword: 'respond_ai',
  };

  useEffect(() => {
    dispatch(IntegrationList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          setValue('access_key_name', newObj?.value?.access_key_name);
          setValue('assess_token', newObj?.value?.assess_token);
          setValue('channel_id', newObj?.value?.channel_id);
          setValue('status', newObj?.value?.status);
        }
      });
  }, []);

  const handleMsegatGatewaySubmit = async (data) => {
    console.log(data, 'data');
    const bodyData = {
      keyword: 'respond_ai',
      value: {
        access_key_name: data.access_key_name,
        assess_token: data.assess_token,
        channel_id: data.channel_id,
        status: data.status,
      },
    };

    dispatch(SaveIntegration(bodyData)).then((res) => {
      if (res.payload.data.success) {
        dispatch(
          IntegrationList({
            keyword: 'respond_ai',
          })
        );
      }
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
            onSubmit={handleSubmit((data) => handleMsegatGatewaySubmit(data))}
          >
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Nphies')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                label={t('User Name')}
                name="Username"
                isRequired={true}
                control={control}
                changehandler={(newValue) => setIsChanged(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="Authorization"
                label={t('Authorization')}
                isRequired={true}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="URL"
                label={t('URL')}
                isRequired={true}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}></Grid>
            <Grid item xs={12} md={6} sx={{ marginLeft: '6px' }}>
              <CustomSwitch
                labelJSX={<Box mb={0.25}>{t('status')}</Box>}
                value={watch('status')}
                onChange={() => {
                  setValue('status', !watch('status'));
                  setIsChanged(true);
                }}
              />
            </Grid>
            <Grid item xs={12} textAlign="right">
              <MuiSubmitBtn variant="contained" disabled={!isChanged} text={t('save')} />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateNphies;
