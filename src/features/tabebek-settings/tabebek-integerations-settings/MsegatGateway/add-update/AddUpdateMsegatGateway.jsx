import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { IntegrationList, SaveIntegration} from '../../config/IntegerationTabebekApi';
import CustomSwitch from 'src/components/form/CustomSwitch';

const AddUpdateMsegatGateway = () => {
  const dispatch = useDispatch();
  const { control, reset, setValue, watch, handleSubmit } = useForm({
    defaultValues: {
      username: '',
      sender_id: '',
      api_key: '',
      url: '',
      status: false,
    },
  });  
  const [isChanged, setIsChanged] = useState(false); // Track if the form has been modified
  const body = {
    keyword : "msegat_gateway"
  }
  useEffect(() => {
    dispatch(IntegrationList(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          setValue('username', newObj?.value?.username);
          setValue('sender_id', newObj?.value?.sender_id);
          setValue('api_key', newObj?.value?.api_key);
          setValue('url', newObj?.value?.url);
          setValue('status', newObj?.value?.status);
        }
      });
  }, []);

  const handleMsegatGatewaySubmit = async (data) => {
    const bodyData = {
      keyword: "msegat_gateway",
      value: {
        username: data.username,
        sender_id: data.sender_id,
        api_key: data?.api_key,
        url: data.url,
        status: data.status
      }
    }
    
    dispatch(SaveIntegration(bodyData)).then((res) => {
      if(res.payload.data.success){
        dispatch(IntegrationList({
          keyword : "msegat_gateway"
        }));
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
                <HeadTitle>{t('Msegat Gateway')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                label={t('Username')}
                name="username"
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
                name="sender_id"
                label={t('Sender ID')}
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
                name="api_key"
                label={t('API Key')}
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
                name="url"
                label={t('URL')}
                isRequired={true}
                changehandler={(newValue) => setIsChanged(true)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{marginLeft: "6px"}}>
                <CustomSwitch
                  labelJSX={<Box mb={0.25}>{t('status')}</Box>}
                  value={watch('status')}
                  onChange={() => {setValue('status', !watch('status')); setIsChanged(true)}}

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

export default AddUpdateMsegatGateway;
