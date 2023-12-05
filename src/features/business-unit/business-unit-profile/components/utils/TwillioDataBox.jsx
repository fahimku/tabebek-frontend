import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { Avatar } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { twillioLogo } from 'src/constants/images';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSwitch from 'src/components/form/MuiSwitch';
import { UpdateTwillioIntegrations } from '../../config/BusinessUnitApi';

const TwillioDataBox = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { integrationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      account_sid: '',
      auth_token: '',
      status: '',
      twilio_number: '',
    },
  });

  useEffect(() => {
    if (id && singleBusinessUnitData?.id) {
      setValue('account_sid', integrationsList?.twillo_gateway?.account_sid);
      setValue('auth_token', integrationsList?.twillo_gateway?.auth_token);
      setValue('status', integrationsList?.twillo_gateway?.status);
      setValue('twilio_number', integrationsList?.twillo_gateway?.twilio_number);
    }
  }, []);

  const handleSave = (data) => {
    dispatch(
      UpdateTwillioIntegrations({
        id,
        twillioObj: data,
      })
    );
  };

  // const handleReset = () => {
  //   setValue('account_sid', '');
  //   setValue('auth_token', '');
  //   setValue('status', '');
  //   setValue('twilio_number', '');
  // };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit((data) => handleSave(data))}>
      <Card variant="outlined" sx={cardStyle}>
        <CardContent className="cardBody">
          <Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="account_sid"
                label={t('account_sid')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="auth_token"
                label={t('auth_token')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="twilio_number"
                label={t('twilio_number')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
          </Box>
          <Avatar src={twillioLogo} className="logoImg" />
        </CardContent>
        <CardActions className="cardFooter">
          <MuiSwitch
            name="status"
            label="click to enable/disable"
            control={control}
            rules={{
              required: false,
            }}
          />
          <Box>
            <MuiSubmitBtn variant="contained" text="save" width="5rem" height="2rem" />
            {/* <MuiSubmitBtn text="reset" width="5rem" height="2rem" onClick={() => handleReset()} /> */}
          </Box>
        </CardActions>
      </Card>
    </Box>
  );
};

export default TwillioDataBox;

const cardStyle = {
  position: 'relative',
  minHeight: '20rem',
  '& .cardBody': {
    display: 'flex',
    justifyContent: 'space-between',
  },
  '& .logoImg': {
    width: '100px',
    height: '100px',
    borderRadius: '0',
    '& img': {
      width: 'auto',
      height: 'auto',
    },
  },
  '& .cardFooter': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: '0',
    right: '0',
    width: '100%',
  },
};
