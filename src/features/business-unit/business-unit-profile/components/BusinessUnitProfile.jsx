import React, { useEffect, useState } from 'react';
import { Grid, Button, MenuItem, Box, Avatar } from '@mui/material';

import { logoDiv } from '../../../comapny-profile/profile.style';
import AddTaxModal from '../../../comapny-profile/components/AddTaxModal';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  BUSignatureImage,
  BUStampImage,
  CreateBusinessUnit,
  GetSingleBusinessUnit,
  UpdateBusinessUnit,
} from '../config/BusinessUnitApi';
import { t } from 'i18next';
import GeneralDocuments from '../../../../components/ui/GeneralDocuments';
import { HeadTitle, TitleWrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSelect from '../../../../components/form/MuiSelect';
import MuiAutoComplete from '../../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../../components/form/MuiDatePicker';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { UpdateDocument } from '../../../../services/shared/SharedApi';
import { GetLogedinBusinessUnits } from '../../../header/config/HeaderApi';
import { getDateFormate, getToday } from '../../../../constants/helper';
import GoBack from '../../../../components/ui/GoBack';
import {
  business_type_list,
  country_code_list,
  country_list,
  currency_list,
  time_zone_list,
} from '../../../../services/shared/SharedObjects';
import { LogoDiv } from '../../styles';
import UploadLogo from 'src/components/ui/UploadLogo';
import { IconButton } from '@material-ui/core';
import BusinessUnitMap from './business-unit-map';
import AddIcon from '@mui/icons-material/Add';
import { GetTaxApplied } from '../../../comapny-profile/config/CompanyProfileApi';

const BusinessUnitProfile = ({ setvalue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      registration_number: '',
      tax_number: '',
      tax_applied: '',
      cchi_number: '',
      type: '',
      email: '',
      address: '',
      other_address: '',
      latitude: '',
      longitude: '',
      account_closure_date: getToday(),
      account_start_date: getToday(),
      bank_account_title: '',
      bank_account_number: '',
      bank_account_iban: '',
      bank_account_swift: '',
      bank_account_format: '',
      currency: {},
      currency_converter: '',
      country_id: null,
      country_code: {},
      time_zone: {},
      street_name: '',
      building_number: '',
      plot_identification: '',
      sub_division_name: '',
      city: '',
      postal_number: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { taxAppliedList } = useSelector((state) => state.CompanyProfileSlice);

  const [open, setOpen] = useState(false);
  const [logoShow, setLogoShow] = useState(null);
  const [signatureShow, setSignatureShow] = useState(null);
  const [stampShow, setStampShow] = useState(null);
  const [logoObj, setLogoObj] = useState(null);

  useEffect(() => {
    if (id || singleBusinessUnitData?.id) {
      dispatch(GetSingleBusinessUnit(id || singleBusinessUnitData?.id))
        .unwrap()
        .then(({ data }) => {
          const newObj = data;
          setValue('country_id', data?.country_id);
          setValue('name', data?.organization_name);
          setValue('other_name', data?.other_name);
          setValue('registration_number', data?.registration_number);
          setValue('tax_number', data?.tax_number);
          // setValue('tax_applied', taxAppliedList?.data?.filter((item) => item?.id == data?.tax_applied)[0]);
          setValue('type', data?.type);
          setValue('cchi_number', data?.cchi_number);
          setValue('currency', data?.currency);
          setValue('currency_converter', data?.currency_converter);
          setValue('email', data?.organization_email);
          setValue('time_zone', data?.time_zone);
          setValue('country_code', data?.country_code);
          setValue('address', data?.address);
          setValue('other_address', data?.other_address);
          setValue('latitude', data?.latitude);
          setValue('longitude', data?.longitude);
          setValue('account_start_date', new Date(data?.account_details?.account_start_date));
          setValue('account_closure_date', new Date(data?.account_details?.account_closure_date));
          setValue('bank_account_title', data?.bank_details?.bank_account_title);
          setValue('bank_account_number', data?.bank_details?.bank_account_number);
          setValue('bank_account_iban', data?.bank_details?.bank_account_iban);
          setValue('bank_account_swift', data?.bank_details?.bank_account_swift);
          setValue('bank_account_format', data?.bank_details?.bank_account_format);
          setValue('currency_converter', '123');
          setValue('street_name', data?.street_name);
          setValue('building_number', data?.building_number);
          setValue('plot_identification', data?.plot_identification);
          setValue('sub_division_name', data?.sub_division_name);
          setValue('city', data?.city);
          setValue('postal_number', data?.postal_number);
          setLogoShow(data?.logo);
          // setStampShow(data?.stamp);
          // setSignatureShow(data?.signature);
          setValue('country_id', data?.country_id);
          // console.log(JSON.parse(data?.tax_applied));
          dispatch(
            GetTaxApplied({
              start_point: 0,
              limit: 100,
            })
          )
            .unwrap()
            .then(({ data }) => {
              const taxValue = data?.data?.find((i) => i?.id == newObj?.tax_applied);
              console.log({ taxValue, sdf: data?.data });
              setValue('tax_applied', taxValue);
            });
        });
    } else {
      dispatch(
        GetTaxApplied({
          start_point: 0,
          limit: 100,
        })
      );
    }
  }, []);

  const handleImages = (buId) => {
    if (stampShow) {
      dispatch(
        BUStampImage({
          document: stampShow,
          type: 'business_unit_stamp',
          id: buId,
        })
      );
    }
    if (signatureShow) {
      dispatch(
        BUSignatureImage({
          document: signatureShow,
          type: 'business_unit_signature',
          id: buId,
        })
      );
    }
  };

  const uploadDocument = (buId) => {
    if (logoObj !== null && buId) {
      const logobody = {
        docMode: id || buId,
        docObj: {
          id: buId,
          document: logoObj,
          type: 'business_unit_logo',
        },
      };
      dispatch(UpdateDocument(logobody));
    }
  };

  const handleProfileSave = (data) => {
    // const taxValue = taxAppliedList?.data?.find((i) => i?.id === data?.tax_applied);
    data.account_closure_date = getDateFormate(watch('account_closure_date'));
    data.account_start_date = getDateFormate(watch('account_start_date'));
    data.sender_code = '';
    data.business_unit_ids = [];
    data.activity_log = "";
    // data.tax_applied = taxValue;
    if (id || singleBusinessUnitData?.id) {
      const body = {
        profile: data,
        id: id || singleBusinessUnitData?.id,
      };
      dispatch(UpdateBusinessUnit(body))
        .unwrap()
        .then(({ data }) => {
          uploadDocument(data?.id);
          handleImages(data?.id);
          data?.id && setvalue(2);
        });
    } else {
      dispatch(CreateBusinessUnit(data))
        .unwrap()
        .then(({ data }) => {
          dispatch(GetLogedinBusinessUnits(userData?.id));
          uploadDocument(data?.id);
          handleImages(data?.id);
          data?.id && setvalue(2);
        });
    }
  };

  const handleReset = () => {
    reset();
    setLogoShow(null);
    setLogoObj(null);
  };

  const taxOption = (option) =>
    option?.description ? `${option?.description || ''} - ${Math.floor(option?.precentage) || ''}%` : '';

  return (
    <>
      <Box>
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleProfileSave)}
          onReset={() => handleReset()}
        >
          <Grid item xs={12} lg={7}>
            <Grid container spacing={2}>
              {/* <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  <GoBack to="/business-unit" />
                  {t('profile')}
                </HeadTitle>
              </TitleWrapper>
            </Grid> */}
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('name')}
                  name="name"
                  isRequired={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('other_name')}
                  name="other_name"
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  isRequired={true}
                  name="registration_number"
                  label={t('registration_number')}
                  control={control}
                  rules={{
                    required: true,
                    pattern: {
                      value: /^(0|[1-9]\d*)(\.\d+)?$/,
                      validate: (value) => value >= 0 && value <= 100,
                      message: 'please add between 0 and 100',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  isRequired={true}
                  name="tax_number"
                  label={t('tax_number')}
                  control={control}
                  rules={{
                    required: true,
                    pattern: {
                      value: /^(0|[1-9]\d*)(\.\d+)?$/,
                      validate: (value) => value >= 0 && value <= 100,
                      message: 'please add between 0 and 100',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  name="tax_applied"
                  label={t('tax_applied')}
                  isRequired={true}
                  disableClearable={true}
                  inputValue={watch('tax_applied')}
                  list={taxAppliedList?.data}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => taxOption(option)}
                  endIcon={
                    <>
                      <IconButton
                        sx={{
                          backgroundColor: (t) => t.palette.grey[300],
                          color: (t) => t.palette.secondary.main,
                          padding: '3px',
                          ':hover': {
                            '.MuiSvgIcon-root': {
                              fill: '#fff !important',
                            },
                            backgroundColor: (t) => t.palette.secondary.main,
                          },
                        }}
                        onClick={() => setOpen(true)}
                      >
                        <AddIcon />
                      </IconButton>
                    </>
                  }
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('cchi_number')}
                  name="cchi_number"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  label={t('currency')}
                  name="currency"
                  list={currency_list}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option.code || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('Currency Converter')}
                  name="currency_converter"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiSelect
                  label={t('business_type')}
                  name="type"
                  isRequired={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                >
                  {business_type_list?.map((item) => (
                    <MenuItem value={item?.id}>{item?.title}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  isRequired={true}
                  name="email"
                  label={t('email')}
                  control={control}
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
                <MuiAutoComplete
                  label={t('time_zone')}
                  name="time_zone"
                  list={time_zone_list}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option.timezone || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  name="country_id"
                  label={t('country')}
                  isRequired={true}
                  list={country_list}
                  isOptionEqualToValue={(option, value) => option?.value === value?.value}
                  getOptionLabel={(option) => option.label || ''}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  label={t('country_code')}
                  name="country_code"
                  list={country_code_list}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option.phonecode || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="street_name"
                  label={t('Street')}
                  isRequired={true}
                  placeholder=""
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="building_number"
                  label={t('Building No.')}
                  isRequired={true}
                  placeholder=""
                  control={control}
                  rules={{
                    required: true,
                    validate: (value) => value.length === 4 || 'Value must be equal to 4 digits.',
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="plot_identification"
                  label={t('Plot')}
                  isRequired={true}
                  placeholder=""
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="sub_division_name"
                  label={t('Sub-Division')}
                  placeholder=""
                  isRequired={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="city"
                  label={t('City')}
                  placeholder=""
                  isRequired={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="postal_number"
                  label={t('Postal No.')}
                  placeholder=""
                  isRequired={true}
                  control={control}
                  rules={{
                    required: true,
                    validate: (value) => value.length === 5 || 'Value must be equal to 5 digits.',
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="latitude"
                  label={t('Latitude')}
                  placeholder=""
                  isRequired={false}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="longitude"
                  label={t('Longitude')}
                  placeholder=""
                  isRequired={false}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <MuiTextField
                  name="address"
                  multiline={true}
                  rows={3}
                  label={t('address')}
                  placeholder="Click on the map to get the address "
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <MuiTextField
                  name="other_address"
                  multiline={true}
                  rows={3}
                  label={t('Other Address')}
                  placeholder=""
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <BusinessUnitMap setValue={setValue} />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={5}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('logo')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <LogoDiv>
              {/* <UploadLogo
                uploadText={t('logo')}
                isImage={singleBusinessUnitData?.logo}
                sendLogo={setLogoShow}
              /> */}
              <Box
                sx={{
                  marginBottom: '8px',
                }}
              >
                <Avatar
                  src={logoShow}
                  sx={{
                    borderRadius: '0',
                    width: '8rem',
                    height: '8rem',
                    border: '.5px solid',
                  }}
                />
                <Button
                  variant="contained"
                  component="label"
                  sx={{
                    marginTop: '10px',
                    textTransform: 'capitalize',
                    width: '8rem',
                  }}
                  onChange={(e) => {
                    const [file] = e.target.files;
                    if (file) {
                      setLogoShow(URL.createObjectURL(file));
                      setLogoObj(e.target.files[0]);
                    }
                  }}
                >
                  LOGO
                  <input type="file" hidden />
                </Button>
              </Box>
              <UploadLogo
                uploadText={t('Signature')}
                // logoshow={signatureImage}
                // setlogoshow={setSignatureImage}
                isImage={singleBusinessUnitData?.signature}
                sendLogo={setSignatureShow}
                isDelete={false}
              />
              <UploadLogo
                uploadText={t('Stamp')}
                // logoshow={stampImage}
                // setlogoshow={setStampImage}
                isImage={singleBusinessUnitData?.stamp}
                sendLogo={setStampShow}
                isDelete={false}
              />
            </LogoDiv>
            {/* <Box sx={logoDiv}>
              <Avatar
                src={logoShow}
                sx={{
                  borderRadius: '0',
                  width: '50%',
                  height: '50%',
                  margin: 'auto',
                }}
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                }}
              >
                <Button
                  variant="contained"
                  component="label"
                  sx={{
                    marginTop: '10px',
                    textTransform: 'capitalize',
                  }}
                  onChange={(e) => {
                    const [file] = e.target.files;
                    if (file) {
                      setLogoShow(URL.createObjectURL(file));
                      setLogoObj(e.target.files[0]);
                    }
                  }}
                >
                  browse logo
                  <input type="file" hidden />
                </Button>
              </Box>
            </Box> */}
            {/* <UploadLogo
              uploadText={t("upload_logo")}
              logoshow={logoShow}
              setlogoshow={setLogoShow}
              sendLogo={setLogoObj}
            /> */}
          </Grid>
          {/* <Grid item xs={12} lg={7}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('bank_details')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="bank_account_title"
                  label={t('account_title')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="bank_account_number"
                  label={t('account_number')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('account_iban')}
                  name="bank_account_iban"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('account_swift')}
                  name="bank_account_swift"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  label={t('account_format')}
                  name="bank_account_format"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid> */}
          {/* <Grid item xs={12} lg={5}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('account_settings')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiDatePicker
                  name="account_start_date"
                  label={t('account_start_date')}
                  required
                  maxDate={watch('account_closure_date')}
                  inputFormat="dd-MM-yyyy"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiDatePicker
                  name="account_closure_date"
                  label={t('account_closure_date')}
                  minDate={watch('account_start_date')}
                  inputFormat="dd-MM-yyyy"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid> */}

          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text={id || singleBusinessUnitData?.id ? t('update') : t('save')} />
            {/* <MuiSubmitBtn
            bgColor="#FF706F"
            endIcon={<FlipCameraAndroidIcon />}
            text={t("reset")}
            onClick={handleReset}
          /> */}
          </Grid>
        </Grid>
      </Box>

      <AddTaxModal open={open} close={() => setOpen(false)} />
    </>
  );
};

export default BusinessUnitProfile;

{
  /* <Grid item xs={12} md={6}>
<MuiSelect
  label={t('tax_applied')}
  name="tax_applied"
  control={control}
  rules={{
    required: false,
  }}
>
  <MenuItem disableRipple>
    <Button
      variant="contained"
      sx={{
        fontSize: '12px',
      }}
      onClick={() => setOpen(true)}
      fullWidth
    >
      {t('add_tax')}
    </Button>
  </MenuItem>
  {taxAppliedList?.data?.map((item) => (
    <MenuItem
      sx={{
        justifyContent: 'center',
      }}
      value={item?.id}
    >
      {`${item?.description}`}-<Box>{`${Math.floor(item?.precentage)}%`}</Box>
    </MenuItem>
  ))}
</MuiSelect>
</Grid> */
}
