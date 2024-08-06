import React, { useEffect, useState } from 'react';
import { Grid, Button, MenuItem, Box, Avatar } from '@mui/material';
import { logoDiv } from '../profile.style';
import AddTaxModal from './AddTaxModal';
import { useDispatch, useSelector } from 'react-redux';
import { GetCompanyProfile, GetTaxApplied, UpdateCompanyProfile } from '../config/CompanyProfileApi';
import { useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, boxWrapper } from '../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSelect from '../../../components/form/MuiSelect';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import GeneralDocuments from '../../../components/ui/GeneralDocuments';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import { UpdateDocument } from '../../../services/shared/SharedApi';
import { getDateFormate, getToday } from '../../../constants/helper';
import { country_code_list, country_list, currency_list, time_zone_list } from '../../../services/shared/SharedObjects';
import GoBack from 'src/components/ui/GoBack';
import { IconButton } from '@material-ui/core';
import AddIcon from '@mui/icons-material/Add';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
      account_closure_date: getToday(),
      account_start_date: getToday(),
      bank_account_title: '',
      bank_account_number: '',
      bank_account_iban: '',
      bank_account_swift: '',
      bank_account_format: '',
      currency: {},
      country_id: null,
      country_code: {},
      time_zone: {},
    },
  });
  const { taxAppliedList } = useSelector((state) => state.CompanyProfileSlice);
  // console.log(currencyList);

  const [open, setOpen] = useState(false);
  const [logoShow, setLogoShow] = useState(null);
  const [logoObj, setLogoObj] = useState(null);

  useEffect(() => {
    dispatch(
      GetTaxApplied({
        start_point: 0,
        limit: 10,
      })
    );
    dispatch(GetCompanyProfile())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('organization_name', data?.organization_name);
          setValue('other_name', data?.other_name);
          setValue('registration_number', data?.registration_number);
          setValue('tax_number', data?.tax_number);
          setValue('tax_applied', JSON.parse(data?.tax_applied || null));
          setValue('currency', data?.currency);
          setValue('organization_email', data?.organization_email);
          setValue('organization_phone', data?.organization_phone);
          setValue('time_zone', data?.time_zone);
          setValue('country_id', data?.country_id);
          setValue('country_code', data?.country_code);
          setValue('address', data?.address);
          setValue('account_start_date', new Date(data?.account_details?.account_start_date));
          setValue('account_closure_date', new Date(data?.account_details?.account_closure_date));
          setValue('bank_account_title', data?.bank_details?.bank_account_title);
          setValue('bank_account_number', data?.bank_details?.bank_account_number);
          setValue('bank_account_iban', data?.bank_details?.bank_account_iban);
          setValue('bank_account_swift', data?.bank_details?.bank_account_swift);
          setValue('bank_account_format', data?.bank_details?.bank_account_format);
          setLogoShow(data?.logo);
        }
      });
  }, []);

  const handleProfileSave = (data) => {
    // const taxValue = taxAppliedList?.data?.find((i) => i?.id === data?.tax_applied);
    data.account_closure_date = getDateFormate(watch('account_closure_date'));
    data.account_start_date = getDateFormate(watch('account_start_date'));
    data.email = data?.organization_email;
    data.id = id;
    // data.tax_applied = taxValue;
    dispatch(UpdateCompanyProfile(data))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          if (logoObj) {
            const logobody = {
              docMode: id,
              docObj: {
                document: logoObj,
                type: 'company_logo',
              },
            };
            dispatch(UpdateDocument(logobody));
            navigate('/company');
          } else {
            navigate('/company');
          }
        }
      });
  };

  const taxOption = (option) =>
    option?.description ? `${option?.description || ''} - ${Math.floor(option?.precentage) || ''}%` : '';

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleProfileSave)}>
          <Grid item xs={12} lg={7}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <GoBack to="/company" />
                  <HeadTitle>{t('profile')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  isRequired={true}
                  name="organization_name"
                  label={t('org_name')}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="other_name"
                  label={t('other_name')}
                  control={control}
                  rules={{
                    required: false,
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
                  list={taxAppliedList?.data}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => taxOption(option)}
                  endIcon={
                    <>
                      <IconButton
                        sx={{
                          backgroundColor: (t) => t.palette.gray.lighter,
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
                <MuiAutoComplete
                  label={t('currency')}
                  name="currency"
                  list={currency_list || []}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.code || ''}
                  inputValue={watch('currency')?.code}
                  // onInputChange={(newValue) => setCurrencyValue(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiTextField
                  isRequired={true}
                  name="organization_email"
                  label={t('organization_email')}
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
                  inputValue={watch('time_zone')?.code}
                  getOptionLabel={(option) => option.timezone || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  label={t('country')}
                  name="country_id"
                  list={country_list}
                  isOptionEqualToValue={(option, value) => option?.value === value?.value}
                  inputValue={watch('country_id')?.label}
                  getOptionLabel={(option) => option?.label || ''}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <MuiAutoComplete
                  label={t('country_code')}
                  name="country_code"
                  list={country_code_list}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  inputValue={watch('country_code')?.phonecode}
                  getOptionLabel={(option) => option.phonecode || ''}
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
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} lg={5}>
            <TitleWrapper>
              <HeadTitle>{t('logo')}</HeadTitle>
            </TitleWrapper>
            <Box sx={logoDiv}>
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
                    setLogoShow(URL.createObjectURL(file));
                    setLogoObj(e.target.files[0]);
                  }}
                >
                  browse logo
                  <input type="file" hidden />
                </Button>
              </Box>
              {/* <UploadLogo
              uploadText="Upload Logo"
              logoshow={logoShow}
              setlogoshow={setLogoShow}
              sendLogo={setLogoObj}
            /> */}
            </Box>
          </Grid>
          <Grid item xs={12} lg={7}>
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
          </Grid>
          <Grid item xs={12} lg={5}>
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
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text={id ? t('update') : t('save')} />
            {/* <MuiSubmitBtn
            bgColor="#FF706F"
            endIcon={<FlipCameraAndroidIcon />}
            text={t("reset")}
            onClick={handleReset}
          /> */}
          </Grid>
        </Grid>
      </Box>
      <Box sx={boxWrapper}>
        <Grid container>
          <Grid item xs={12} md={7}>
            <GeneralDocuments type="company_document" />
          </Grid>
          <Grid item xs={12} md={5}></Grid>
        </Grid>
      </Box>
      <AddTaxModal open={open} close={() => setOpen(false)} />
    </>
  );
};

export default Profile;

{
  /* <Grid item xs={12} md={6}>
<MuiSelect
  label={t('tax_applied')}
  name="tax_applied"
  isRequired={true}
  control={control}
  rules={{
    required: true,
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
  {taxAppliedList?.data?.map((item, index) => (
    <MenuItem
      sx={{
        justifyContent: 'center',
      }}
      key={`${index}_${item?.precentage}`}
      value={item?.id}
      // value={`${item?.description}-${Math.floor(item?.precentage)}%}`}
    >
      {`${item?.description}`}-<Box>{`${Math.floor(item?.precentage)}%`}</Box>
    </MenuItem>
  ))}
</MuiSelect>
</Grid> */
}
