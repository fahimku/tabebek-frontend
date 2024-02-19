import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { Avatar } from '@mui/material';
import msegatImage from '../../../../../assets/images/msegat.png';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSwitch from 'src/components/form/MuiSwitch';
import { useDispatch, useSelector } from 'react-redux';
import { UpdateWaseelIntegrations } from '../../config/BusinessUnitApi';
import { useParams } from 'react-router-dom';

const MsegatDataBox = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { integrationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      username: '',
      sender_id: '',
      api_key: '',
      url: '',
      status: false,
    },
  });

  //   useEffect(() => {
  //     if (id && singleBusinessUnitData?.id) {
  //       setValue('username', integrationsList?.waseel_gateway?.username);
  //       setValue('sender_id', integrationsList?.waseel_gateway?.sender_id);
  //       setValue('waseel_url', integrationsList?.waseel_gateway?.waseel_url);
  //       setValue('api_key', integrationsList?.waseel_gateway?.api_key);
  //       setValue('status', integrationsList?.waseel_gateway?.status);
  //     }
  //   }, []);

  const handleSave = (data) => {
    // dispatch(
    //   UpdateWaseelIntegrations({
    //     id,
    //     waseelObj: data,
    //   })
    // );
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit((data) => handleSave(data))}>
      <Card variant="outlined" sx={cardStyle}>
        <CardContent className="cardBody">
          <Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="username"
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
                name="sender_id"
                label={t('sender ID')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Box>
            <Box mb={2} width={200}>
              <MuiTextField
                name="api_key"
                label={t('Api Key')}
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
          {/* <img src={msegatImage} alt="msegatImage" /> */}
          <Avatar src={msegatImage} className="logoImg" />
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

export default MsegatDataBox;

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
    '.MuiAvatar-img': {
      height: 'auto',
    },
    // '& img': {
    //   width: 'auto',
    //   height: 'auto',
    // },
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
