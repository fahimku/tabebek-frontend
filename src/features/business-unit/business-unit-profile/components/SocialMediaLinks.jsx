import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid } from '@mui/material';
import { customInput } from '../../../comapny-profile/profile.style';

import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { GetSocialMedia, UpdateSocialMedia } from '../config/BusinessUnitApi';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper } from '../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';

const SocialMediaLinks = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleBusinessUnitData, socialMediaList } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [socialMediaObj, setsocialMediaObj] = useState({
    business_unit_id: singleBusinessUnitData?.id,
    facebook_url: '',
    twitter_url: '',
    linkedin_url: '',
    google_plus_url: '',
  });
  const [formShow, setFormShow] = useState(false);

  useEffect(() => {
    if (id || singleBusinessUnitData?.id) {
      dispatch(GetSocialMedia(id || singleBusinessUnitData?.id)).then(
        ({
          payload: {
            data: { data },
          },
        }) => {
          setsocialMediaObj({
            business_unit_id: id || singleBusinessUnitData?.id,
            facebook_url: data?.facebook_url,
            twitter_url: data?.twitter_url,
            linkedin_url: data?.linkedin_url,
            google_plus_url: data?.google_plus_url,
          });
        }
      );
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setsocialMediaObj({
      ...socialMediaObj,
      [name]: value,
    });
  };

  const handleSocialMedia = () => {
    dispatch(UpdateSocialMedia(socialMediaObj));
  };

  const handleReset = () => {
    setsocialMediaObj({
      facebook_url: '',
      twitter_url: '',
      linkedin_url: '',
      google_plus_url: '',
    });
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Social Media Links')}</HeadTitle>
            {roleHasPermissionList?.business_unit_social_media?.add && (
              <MuiSubmitBtn
                text="new"
                type="button"
                variant="contained"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => setFormShow(true)}
              />
            )}
          </TitleWrapper>
        </Grid>
        {formShow ? (
          <>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                focused
                sx={customInput}
                label={t('Facebook')}
                variant="outlined"
                size="small"
                name="facebook_url"
                value={socialMediaObj.facebook_url || ''}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                focused
                sx={customInput}
                label={t('Twitter')}
                variant="outlined"
                size="small"
                name="twitter_url"
                value={socialMediaObj.twitter_url || ''}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                focused
                sx={customInput}
                label={t('Linkedin')}
                variant="outlined"
                size="small"
                name="linkedin_url"
                value={socialMediaObj.linkedin_url || ''}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                focused
                sx={customInput}
                label={t('Google Plus')}
                variant="outlined"
                size="small"
                name="google_plus_url"
                value={socialMediaObj.google_plus_url || ''}
                onChange={handleChange}
              />
            </Grid>
          </>
        ) : null}
      </Grid>
      {formShow ? (
        <Grid
          item
          xs={12}
          sx={{
            margin: { xs: '15px 0', xxl: '20px 0', xxxl: '30px 0' },
            textAlign: 'right',
          }}
        >
          <Button
            variant="contained"
            sx={{
              fontSize: '12px',
              marginRight: { xs: '0', md: '1rem' },
              marginBottom: { xs: '1rem', md: '0' },
              height: '40px',
              width: { xs: '100%', md: '8rem' },
            }}
            onClick={handleSocialMedia}
          >
            {t('save')}
          </Button>
          <Button
            variant="contained"
            sx={{
              fontSize: '12px',
              height: '40px',
              width: { xs: '100%', md: '8rem' },
              backgroundColor: '#FF706F',
            }}
            endIcon={<FlipCameraAndroidIcon />}
            onClick={handleReset}
          >
            {t('reset')}
          </Button>
        </Grid>
      ) : null}
    </>
  );
};

export default SocialMediaLinks;
