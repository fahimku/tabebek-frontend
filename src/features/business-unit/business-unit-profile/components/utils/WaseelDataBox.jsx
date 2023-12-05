import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { Avatar } from '@mui/material';
import waseelImage from '../../../../../assets/images/waseel-logo.svg';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSwitch from 'src/components/form/MuiSwitch';
import { useDispatch, useSelector } from 'react-redux';
import { UpdateWaseelIntegrations } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';

const WaseelDataBox = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { integrationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      waseel_username: '',
      waseel_password: '',
      waseel_url: '',
      waseel_sendercode: '',
      status: false,
    },
  });

  useEffect(() => {
    if (id && singleBusinessUnitData?.id) {
      setValue('waseel_username', integrationsList?.waseel_gateway?.waseel_username);
      setValue('waseel_password', integrationsList?.waseel_gateway?.waseel_password);
      setValue('waseel_url', integrationsList?.waseel_gateway?.waseel_url);
      setValue('waseel_sendercode', integrationsList?.waseel_gateway?.waseel_sendercode);
      setValue('status', integrationsList?.waseel_gateway?.status);
    }
  }, []);

  const handleSave = (data) => {
    dispatch(
      UpdateWaseelIntegrations({
        id,
        waseelObj: data,
      })
    );
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit((data) => handleSave(data))}>
      <Card variant="outlined" sx={cardStyle}>
        <CardContent className="cardBody">
          <Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="waseel_username"
                label={t('user name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="waseel_password"
                label={t('password')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="waseel_sendercode"
                label={t('sender code')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="waseel_url"
                label={t('url')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
          </Box>
          <Avatar src={waseelImage} className="logoImg" />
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
            <MuiSubmitBtn type="submit" variant="contained" text="save" width="5rem" height="2rem" />
            {/* <MuiSubmitBtn type="reset" text="reset" width="5rem" height="2rem" /> */}
          </Box>
        </CardActions>
      </Card>
    </Box>
  );
};

export default WaseelDataBox;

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
