import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';

const SendSmsForm = () => {
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      send_phone: '',
    },
  });

  const handleSubmitPhone = (data) => {
    const body = {
      id: hashId,
      obj: {
        type: 'Phone',
        email: '',
        link: send_link,
        phone_number: data?.send_phone,
      },
    };
    dispatch(SendConsentMailSms(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          reset();
        }
      });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop={3}
        paddingLeft={3}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleSubmitPhone(data))}
      >
        <Grid item xs={12}>
          <MuiTextField
            name="send_phone"
            label={t('Phone')}
            type="number"
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" type="submit" width="6rem" height="2.2rem" text="Send" />
        </Grid>
      </Grid>
    </>
  );
};

export default SendSmsForm;
