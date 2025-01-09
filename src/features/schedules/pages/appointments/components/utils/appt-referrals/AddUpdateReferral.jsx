import { Autocomplete, Box, Chip, CircularProgress, Divider, Grid, InputAdornment, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import ReferralServicesAndPackagesModal from './ReferralServicesAndPackagesModal';
import ReferralServicesAndPackagesTable from './ReferralServicesAndPackagesTable';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { removeTreatmentSelectedServicesAndPackages, resetReferral } from 'src/features/clinical/config/ClinicalSlice';
import { useForm } from 'react-hook-form';
import { boxWrapper, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { toast } from 'react-toastify';
import {
  BranchSpeciality,
  BranchSpecialityUser,
  SendAppointmentReferral,
  UpdateAppointmentReferral,
} from 'src/features/clinical/config/ClinicalApi';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { debounceFunc } from 'src/constants/helper';
import { CalendarReferralPatient, PatientApptSearch, ViewApptReferral } from '../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import GoBack from 'src/components/ui/GoBack';
import { GetRefrralServiceOrder } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import { handleReferralServicesAndPackagesApt } from '../../../config/AppointmentSlice';
import { reset } from 'numeral';

const AddUpdateReferral = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split('/');
  const disabledForView = pathSegments[2] === 'view';

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { setValue, watch, control } = useForm({
    defaultValues: {
      speciality_id: '',
      business_unit_id: '',
      sub_speciality_id: '',
      patient_id: '',
      staff_id: '',
      note: '',
    },
  });
  const { pathname } = useLocation();
  const { id } = useParams();

  const { apptReferralObject } = useSelector((state) => state.AppointmentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const patientRef = useRef('');
  const aptSearchRef = useRef('');

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aptLoading, setAptLoading] = useState(false);
  const [spList, setSpList] = useState([]);
  const [docList, setDocList] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [aptSearch, setAptSearch] = useState('');

  useEffect(() => {
    if (!watch('staff_id')) {
      dispatch(removeTreatmentSelectedServicesAndPackages({ isReset: true }));
    }
  }, [watch('staff_id')]);

  const handleSpOpen = (bData) => {
    dispatch(BranchSpeciality(bData && bData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
        }
      });
  };

  const handleAssignServices = () => {
    setShow(true);
  };
  const handleDoctor = (newValue) => {
    const body = {
      speciality_id: newValue?.id || '',
      business_unit_id: watch('business_unit_id')?.id || '',
    };
    dispatch(BranchSpecialityUser(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(
            data?.data && data?.data.length > 0 && data?.data.filter((doc) => doc.id !== watch('appt_id').staff_id)
          );
        }
      });
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  const handleSubmitForm = () => {
    if (!watch('patient_id') || !watch('business_unit_id') || !watch('appt_id')) {
      return toast.warn('Please fill all fields.');
    }

    const packages = [];
    const services =
      apptReferralObject?.referralServicesAndPackages &&
      apptReferralObject?.referralServicesAndPackages.length > 0 &&
      apptReferralObject?.referralServicesAndPackages.filter(({ type, quantity, id }) => {
        if (type === 'Package') {
          packages.push({ id, quantity });
        } else {
          return { id, quantity };
        }
      });

    const obj = {
      business_unit_id: watch('business_unit_id')?.id || '',
      staff_id: watch('staff_id')?.id || '',
      speciality_id: watch('speciality_id')?.id || '',
      sub_speciality_id: watch('sub_speciality_id')?.id || '',
      note: watch('note') || '',
      appointment_id: watch('appt_id')?.id || '',
      patient_id: watch('patient_id')?.id,
      bill_type: watch('patient_id')?.bill_type,
      services: services,
      packages: packages,
    };
    dispatch(id ? UpdateAppointmentReferral({ id, ...obj }) : SendAppointmentReferral(obj))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          navigate('/appointment-referrals');
        }
      });
  };

  useEffect(() => {
    if (id) {
      dispatch(ViewApptReferral(id))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            let apptObj = {
              speciality: data?.data?.speciality_information?.name || '',
              doctor_name: data?.data?.from_staff_information?.name || '',
              business_unit: data?.data?.from_business_unit_information?.name || '',
              business_unit: data?.data?.from_business_unit_information?.name || '',
              staff_id: data?.data?.from_staff_information?.id || '',
              ...data?.data?.parent_appointment_information,
            };

            handleSpOpen(data?.data?.to_business_unit_information);
            handleDoctor(data?.data?.speciality_information);

            setValue('business_unit_id', data?.data?.to_business_unit_information || '');
            setValue('staff_id', data?.data?.to_staff_information || '');
            setValue('speciality_id', {
              id: data?.data?.speciality_information?.id || '',
              speciality_name: data?.data?.speciality_information?.name || '',
            });
            setValue('sub_speciality_id', data?.data?.sub_speciality_information || '');
            setValue('note', data?.data?.note);
            setValue('appt_id', apptObj);
            setValue('patient_id', data?.data?.patient_information);
            // handlePatientSearch();
            handleAptSearch();
            // services: services,
            // packages: packages,
          }
        });
    }
  }, []);

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      // if (patientRef.current) {
      setLoading(true);
      return dispatch(
        CalendarReferralPatient({
          text: patientRef.current || '',
        })
      ).then(() => {
        setLoading(false);
      });
      // }
    }, 1000),
    []
  );

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';

  const handleAptSearch = React.useCallback(
    debounceFunc(() => {
      setAptLoading(true);
      return dispatch(
        PatientApptSearch({
          patient_id: watch('patient_id')?.id,
          search: aptSearchRef.current || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setAptLoading(false);
          }
        });
    }, 1000),
    []
  );

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/appointment-referrals" />
          {t(id ? (disabledForView ? 'view_referral' : 'update_referral') : 'add_referral')}
        </HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} pt={1}>
          <Grid item xs={12} md={4} xl={2}>
            <Autocomplete
              size="small"
              ref={patientRef}
              id="patient_id"
              disableClearable
              disabled={disabledForView}
              options={apptReferralObject?.patientList || []}
              getOptionLabel={(option) => pName(option) || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={watch('patient_id') || ''}
              onChange={(_, value) => {
                setValue('patient_id', value);
                setValue('appt_id', '');
                setValue('business_unit_id', '');
                setValue('note', '');
                setValue('speciality_id', '');
                setValue('sub_speciality_id', '');
                setValue('staff_id', '');
                dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));

                handleAptSearch(true);
              }}
              inputValue={patientName}
              onInputChange={(_, value) => {
                patientRef.current = value;
                setPatientName(value);
              }}
              renderInput={(params) => {
                params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
                params.InputProps.endAdornment = (
                  <>
                    <InputAdornment position="end">
                      {loading && <CircularProgress color="inherit" size={20} />}
                    </InputAdornment>
                    {params.InputProps.endAdornment}
                  </>
                );
                return (
                  <TextField
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                    label={`${t('patient')}*`}
                    placeholder="Search patient by name/ MRN/ Phone/ ID"
                  />
                );
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              innerRef={aptSearchRef}
              name="appt_id"
              disabled={disabledForView || !watch('patient_id')}
              label={`${t('select_appointment')}*`}
              placeholder="search..."
              loading={aptLoading}
              list={apptReferralObject.patientAptList || ''}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) =>
                option?.appointment_id
                  ? `Apt No.${option?.appointment_id || ''}, ${option?.appointment_date || ''}, ${option?.start_time || ''}, (${option?.speciality || ''})`
                  : ''
              }
              inputValue={aptSearch}
              onInputChange={(newValue) => {
                aptSearchRef.current = newValue;
                setAptSearch(newValue);
              }}
              handleKeyDown={(e) => handleAptSearch(false)}
              value={watch('appt_id')}
              changehandler={(newValue) => setValue('appt_id', newValue)}
              endIcon={aptLoading && <CircularProgress color="inherit" size={20} />}
            />
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'space-around', p: 2 }}>
          <Box sx={{ width: '40%' }}>
            <Divider sx={{ mb: 2 }}>
              <Chip label="From" size="small" />
            </Divider>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <MuiTextField
                  name="from_business_unit"
                  label={t('from_business_unit')}
                  required={false}
                  control={control}
                  fullWidth
                  inputValue={watch('appt_id')?.business_unit || ''}
                  disabled
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiTextField
                  name="speciality_id"
                  label={t('speciality_from')}
                  required={false}
                  control={control}
                  fullWidth
                  inputValue={watch('appt_id')?.speciality || ''}
                  disabled
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiTextField
                  name="from_practitioner"
                  label={t('from_practitioner')}
                  required={false}
                  control={control}
                  fullWidth
                  inputValue={watch('appt_id')?.doctor_name || ''}
                  disabled
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Box>

          <Divider orientation="vertical" variant="middle" flexItem />
          <Box sx={{ width: '40%' }}>
            <Divider sx={{ mb: 2 }}>
              <Chip label="To" size="small" />
            </Divider>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Autocomplete
                  name="Business Unit"
                  disabled={disabledForView}
                  options={logedinBusinessunitList || []}
                  size="small"
                  getOptionLabel={(option) => option?.name || ''}
                  disableClearable
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  value={watch('business_unit_id')}
                  onChange={(_, newValue) => {
                    // reset();
                    setValue('business_unit_id', newValue);
                    setValue('speciality_id', '');
                    setValue('sub_speciality_id', '');
                    setValue('staff_id', '');
                    dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                    handleSpOpen(newValue);
                  }}
                  renderInput={(params) => (
                    <TextField
                      label={`${t('to_business_unit')}*`}
                      InputLabelProps={{ shrink: true }}
                      {...params}
                      placeholder="Choose"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  name="speciality_id"
                  options={spList || []}
                  size="small"
                  disabled={disabledForView || !watch('business_unit_id')}
                  getOptionLabel={(option) => option?.speciality_name || ''}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  value={watch('speciality_id')}
                  onChange={(_, newValue) => {
                    setValue('speciality_id', newValue || '');
                    setValue('sub_speciality_id', newValue ? newValue?.sub_specialities[0] : '');

                    setValue('staff_id', '');
                    dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                    if (newValue) {
                      handleDoctor(newValue);
                    }
                  }}
                  renderInput={(params) => (
                    <TextField label={t('Speciality')} focused {...params} placeholder="Choose" />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  name="staff_id"
                  options={docList || []}
                  size="small"
                  getOptionLabel={(option) => option?.name || ''}
                  value={watch('staff_id')}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  disabled={disabledForView || !watch('sub_speciality_id')}
                  onChange={(_, newValue) => {
                    setValue('staff_id', newValue);
                    dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                  }}
                  renderInput={(params) => (
                    <TextField
                      label={t('to_practitioner')}
                      focused
                      InputLabelProps={{ shrink: true }}
                      {...params}
                      placeholder="Choose"
                    />
                  )}
                />
              </Grid>
            </Grid>
          </Box>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <MuiTextField
              disabled={disabledForView}
              name="note"
              label={t('note')}
              required={false}
              control={control}
              rows={3.4}
              multiline
              fullWidth
              rules={{
                required: false,
              }}
            />
          </Grid>
          {!disabledForView && (
            <Grid item xs={12} display={'flex'}>
              <MuiSubmitBtn
                disabled={!watch('staff_id')}
                variant="text"
                textSize="1rem"
                marginLeft="0px"
                width="7rem"
                type="button"
                startIcon={<AddIcon />}
                text={t('Item')}
                onClick={() => handleAssignServices()}
              />
            </Grid>
          )}
          <Grid item xs={12}>
            <ReferralServicesAndPackagesTable disabledForView={disabledForView} watch={watch} />
          </Grid>
          {!disabledForView && (
            <Grid item xs={12} display={'flex'} mt={2}>
              <MuiSubmitBtn
                text={t(id ? 'update' : 'save')}
                variant="contained"
                // disabled={!watch('staff_id')}
                width="6rem"
                type="button"
                marginLeft="auto"
                onClick={() => handleSubmitForm()}
              />
            </Grid>
          )}
        </Grid>
        {show && (
          <ReferralServicesAndPackagesModal
            open={show}
            close={() => setShow(false)}
            watch={watch}
            isAdded={handleAdded}
          />
        )}
      </Box>
    </>
  );
};

export default AddUpdateReferral;
