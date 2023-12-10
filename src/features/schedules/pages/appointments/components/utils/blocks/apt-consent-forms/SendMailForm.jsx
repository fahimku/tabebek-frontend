import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { SendConsentMailSms } from '../../../../config/AppointmentApi';

const SendMailForm = ({ hashId, send_link }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      send_mail: '',
    },
  });

  const handleSubmitMail = (data) => {
    const body = {
      id: hashId,
      obj: {
        type: 'Email',
        email: data?.send_mail,
        link: send_link,
        phone_number: '',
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
        onSubmit={handleSubmit((data) => handleSubmitMail(data))}
      >
        <Grid item xs={12}>
          <MuiTextField
            name="send_mail"
            label={t('Email')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: '',
              },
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

export default SendMailForm;
