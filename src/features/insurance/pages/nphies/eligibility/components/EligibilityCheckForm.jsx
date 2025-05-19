import { t } from 'i18next';
import { boxWrapper, HeadTitle, TitleWrapper } from '../../../../../../services/shared/sharedStyle'
import GoBack from 'src/components/ui/GoBack';
import {  Box, Button, FormControl, Grid, IconButton, InputLabel, OutlinedInput, Tooltip, Typography } from '@mui/material';
import {  useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSwitch from 'src/components/form/MuiSwitch';
import {  Send } from '@mui/icons-material';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import EligibilityResponse from './EligibilityResponse';
import { ageCalculator } from 'src/constants/helper';
import hijriDate from 'hijri-date';
const EligibilityCheckForm = () => {
    const { handleSubmit, reset, control, watch, setValue, setError , formState:{errors}} = useForm({
        defaultValues: {
            branch: '',
            insurance: '',
            identifier_type: '',
            identifier_id: '',
            id: '',
            mrn: '',
            first_name: '',
            family_name: '',
            birth_date: '',
            is_hijri: false,
            hijri_birth_date: '',
            gender: '',
            marital_status: '',
            profession: '',
            memeber_id: '',
            network: '',
            policy_number: '',
            policy_holder: '',
            class_name: '',
            relationship: '',
            process_priority: '',
            service_period_from: '',
            service_period_to: '',
            transfer: false,
            emergency: false,
            purpose: '',
            new_born: false,
            new_born_mrn: '',
            new_born_gender: '',
            new_born_first_name: '',
            new_born_family_name: '',
            new_born_birth_date: '',
        }
    });

    var hijriInput = document.getElementById('calender');

    const handleSearchById = () => {
        if (!watch("identifier_id")) {
            setError("identifier_id", true);
            
        }

        if (!watch("id")) {
            setError("id", true);
            
        }
    }
    const handleHijriDate = () => {
        if (hijriInput?.value) {
          var newone = hijriInput?.value?.split('-');
          var newdate = new hijriDate(Number(newone[2]), Number(newone[1]), Number(newone[0]));
          const dayGreg = newdate.toGregorian();
          // setValue('date_of_birth', dayGreg);
          handleDateOfBirth(dayGreg);
          
        }
      };

    const handleDateOfBirth = (newValue) => {
        if (!newValue) {
          setValue('birth_date', null);
          setValue('hijri_birth_date', ``);
          hijriInput.value = '';
          
          
        } else {
          setValue('birth_date', newValue);
          const { age, ageInHijri } = ageCalculator(newValue);
          setValue('age', `${age?.years} year, ${age?.months} month, ${age?.days} days. `);
          setValue('hijri_birth_date', `${ageInHijri?.hijriYear}-${ageInHijri?.hijriMonth}-${ageInHijri?.hijriDay}`);
          hijriInput.value = `${ageInHijri?.hijriYear}-${ageInHijri?.hijriMonth}-${ageInHijri?.hijriDay}`;
          
        }
      };
    const handleSubmitEligibility = data => {
        console.log({data})
    }
  return (
      <>
          <TitleWrapper>
              <HeadTitle>
                  <GoBack to="/insurance-dashboard" />
                  {t("Eligibility Check")}
              </HeadTitle>
          </TitleWrapper>
          <Box sx={boxWrapper} >
              <Grid component={"form"} container noValidate marginTop spacing={2} onSubmit={handleSubmit(handleSubmitEligibility)} >
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="branch"
                          label={t("Payer")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="insurance"
                          label={t("Insurance")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="identifier_type"
                          label={t("Identifier Type")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} md={4}>
                      <Grid container>
                          <Grid item xs={6}>
                              <MuiAutoComplete
                                  name="identifier_id"
                                  label={t("Identifier ID")}
                                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                                  disableClearable={false}
                                  getOptionLabel={(option) => option?.name || ''}
                                  control={control}
                                  list={[]}
                                  isRequired={true}
                                  rules={{
                                      required: true
                                  }}
                              />
                          </Grid>
                          <Grid item xs={6}>
                              <MuiTextField
                                  name="id"
                                  label={"ID"}
                                  control={control}
                                  placeholder={"ID"}
                                  isRequired={true}
                                  rules={{ required: true }}
                              >
                                  <IconButton
                                      onClick={handleSearchById}
                                      variant="contained"
                                      size="small"
                                      edge="end"
                                  >
                                      <Send fontSize="small" />
                                  </IconButton>
                              </MuiTextField>
                          </Grid>

                      </Grid>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="mrn"
                          label={t("MRN")}
                          placeholder={"MRN"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="first_name"
                          label={t("First Name")}
                          placeholder={"First Name"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="family_name"
                          label={t("Family name")}
                          placeholder={"Family Name"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <Grid container spacing={2} alignItems="center">
                          <Grid item xs={8}>
                              <CustomDatePickerFrmHok
                                  name="birth_date"
                                  label={t('Birth date')}
                                  maxDate={watch('expiry_date')}
                                  selected={watch("birth_date")}
                                  onChange={(newValue) => handleDateOfBirth(newValue)}
                                  control={control}
                                  errors={errors}
                                  isRequired={true}
                                  rules={{ required: true }}
                              />
                          </Grid>
                          <Grid item xs={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Tooltip title="Is Hijri?" placement="top" arrow>
                                  <span> {/* Wrap with span for tooltip to work on disabled elements */}
                                      <MuiSwitch
                                          name="is_hijri"
                                          size="large"
                                          label=""
                                          control={control}
                                          required={false}
                                          rules={{ required: false }}
                                      />
                                  </span>
                              </Tooltip>

                          </Grid>
                      </Grid>
                  </Grid>
                   <Grid item xs={12} sm={6} md={3} xl={2}>
                      <Box
                          sx={{
                              '.MuiSvgIcon-root': {
                                  fontSize: '1.3rem',
                              },
                          }}
                      >
                          <FormControl focused fullWidth variant="outlined">
                              <InputLabel htmlFor="hijri_birth_date">{t('hijri_date_of_birth')}</InputLabel>
                              <OutlinedInput
                                  id="calender"
                                  label={t('hijri_birth_date')}
                                  size="small"
                                  onChange={(e) => {
                                      setValue('date_of_birth', null);
                                     
                                  }}
                              />
                          </FormControl>
                          <datepicker-hijri
                              placeholder="dd-mm-yyyy"
                              reference="calender"
                              placement="bottom"
                              date-format="iDD-iMM-iYYYY"
                              max-date={new Date()}
                              // selected-date="1441/02/01"
                              onClick={() => handleHijriDate()}
                          ></datepicker-hijri>
                      </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="gender"
                          label={t("Gender")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="marital_status"
                          label={t("Marital Status")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="profession"
                          label={t("Profession")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="member_id"
                          label={t("Member ID")}
                          placeholder={"Member ID"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="network"
                          label={t("Network")}
                          placeholder={"Network"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="policy_number"
                          label={t("Policy Number")}
                          placeholder={"Policy Number"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="policy_holder"
                          label={t("Policy Holder")}
                          placeholder={"Policy Holder"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiTextField
                          name="class_name"
                          label={t("Class Name")}
                          placeholder={"Class Name"}
                          isRequired={true}
                          control={control}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="relationship"
                          label={t("Relationship")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiAutoComplete
                          name="process_priority"
                          label={t("Process Priority")}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <CustomDatePickerFrmHok
                          name="service_period_from"
                          label={t('Service Period From')}
                          selected={watch("service_period_from")}
                          onChange={newValue => setValue("service_period_from", newValue)}
                          control={control}
                          errors={errors}
                          isRequired={true}
                          rules={{ required: true }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <CustomDatePickerFrmHok
                          name="service_period_to"
                          label={t('Service Period To')}
                          selected={watch("service_period_to")}
                          onChange={newValue => setValue("service_period_to", newValue)}
                          control={control}
                          isRequired={false}
                          rules={{ required: false }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiSwitch
                          name="transfer"
                          label={"Transfer"}
                          control={control}
                          rules={{ required: false }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <Grid item xs={6}>
                          <MuiSwitch
                              name="emergency"
                              label={"Emergency"}
                              control={control}
                              rules={{ required: false }}
                          />
                      </Grid>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                      <MuiAutoComplete
                          name="purpose"
                          label={"Purpose"}
                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                          disableClearable={false}
                          getOptionLabel={(option) => option?.name || ''}
                          control={control}
                          list={[]}
                          isRequired={true}
                          rules={{
                              required: true
                          }}
                      />
                  </Grid>
                  <Grid item xs={12} sm={6} md={3} xl={2}>
                      <MuiSwitch
                          name="new_born"
                          label={"New born"}
                          control={control}
                          rules={{ required: false }}
                      />
                  </Grid>
                  {watch("new_born") && (
                      <Grid item xs={12}>
                          <Box
                              sx={{
                                  border: t => `2px solid ${t.palette.primary.light}`,
                                  borderRadius: 1,
                                  p: 2,
                                  mt: 2,
                                  position: 'relative',
                                  animation: '$enter 0.5s ease',
                                  '@keyframes enter': {
                                      '0%': {
                                          opacity: 0,
                                          transform: 'translateY(50px)'
                                      },
                                      '100%': {
                                          opacity: 1,
                                          transform: 'translateY(0)'
                                      }
                                  }
                              }}
                          >
                              {/* Floating Badge Header */}
                              <Box sx={{
                                  position: 'absolute',
                                  top: 0,
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                  px: 1
                              }}>
                                  <Box sx={{
                                      bgcolor: t => t.palette.primary.light,
                                      color: t => t.palette.primary.dark,
                                      borderRadius: 0.25,
                                      p: 0.5,
                                      boxShadow: 1,
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 1
                                  }}>
                                      <Typography variant="caption">New Born Info</Typography>
                                  </Box>
                              </Box>

                              <Grid container spacing={2} sx={{ pt: 2 }}>
                                  {/* Rest of your form fields remain the same */}
                                  <Grid item xs={12} sm={6} md={3} xl={2}>
                                      <MuiTextField
                                          name="new_born_mrn"
                                          label="MRN"
                                          control={control}
                                          required={watch("new_born")}
                                          placeholder="MRN"
                                          rules={{ required: watch("new_born") }}
                                      />
                                  </Grid>

                                  <Grid item xs={12} sm={6} md={3} xl={2}>
                                      <MuiAutoComplete
                                          name="new_born_gender"
                                          label="Child Gender"
                                          isOptionEqualToValue={(option, value) => option?.id === value?.id}
                                          disableClearable={false}
                                          getOptionLabel={(option) => option?.name || ''}
                                          control={control}
                                          list={[]}
                                          isRequired={true}
                                          rules={{ required: true }}
                                      />
                                  </Grid>

                                  <Grid item xs={12} sm={6} md={3} xl={2}>
                                      <MuiTextField
                                          name="new_born_first_name"
                                          label="First Name"
                                          control={control}
                                          required={watch("new_born")}
                                          placeholder="First Name"
                                          rules={{ required: watch("new_born") }}
                                      />
                                  </Grid>

                                  <Grid item xs={12} sm={6} md={3} xl={2}>
                                      <MuiTextField
                                          name="new_born_family_name"
                                          label="Family Name"
                                          control={control}
                                          required={watch("new_born")}
                                          placeholder="Family Name"
                                          rules={{ required: watch("new_born") }}
                                      />
                                  </Grid>

                                  <Grid item xs={12} sm={6} md={3} xl={2}>
                                      <CustomDatePickerFrmHok
                                          name="new_born_birth_date"
                                          label="Birth Date"
                                          control={control}
                                          errors={errors}
                                          isRequired={watch("new_born")}
                                          rules={{ required: watch("new_born") }}
                                          selected={watch("new_born_birth_date")}
                                          maxDate={new Date()}
                                      />
                                  </Grid>
                              </Grid>
                          </Box>
                      </Grid>
                  )}
                  <Grid item xs={12} textAlign={"right"}>
                      <Button variant='outlined' onClick={() => reset()} >
                          Reset
                      </Button>
                      <MuiSubmitBtn height="2.2rem" variant="contained" text={t("Submit")} />
                  </Grid>
              </Grid>
          </Box>
          <Grid xs={12} marginTop>
              <EligibilityResponse />
          </Grid>
      </>
  )
}

export default EligibilityCheckForm