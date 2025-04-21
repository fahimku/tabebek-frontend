import {
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import ReferralServicesAndPackagesTable from './ReferralServicesAndPackagesTable';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { AccordionStyle, boxWrapper, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { toast } from 'react-toastify';
import {
  BranchSpeciality,
  BranchSpecialityUser,
  SendAppointmentReferral,
  UpdateAppointmentReferral,
} from 'src/features/clinical/config/ClinicalApi';
import { debounceFunc } from 'src/constants/helper';
import {
  CalendarReferralPatient,
  PatientApptSearch,
  SearchPatientServiceOrder,
  ViewApptReferral,
} from '../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import GoBack from 'src/components/ui/GoBack';
import {
  handleReferralServicesAndPackagesApt,
  handleReferralsLogs,
  removeReferralServicesAndPackagesApt,
} from '../../../config/AppointmentSlice';
import ReferralServicesAndPackagesModal from './ReferralServicesAndPackagesModal';
import { ExpandMore } from '@mui/icons-material';
import ApptReferralsLogs from './ApptReferralsLogs';

const AddUpdateReferral = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const patientRef = useRef('');
  const aptSearchRef = useRef('');
  const fetchRef = useRef(false);
  const { id } = useParams();
  const pathSegments = location.pathname.split('/');
  const disabledForView = pathSegments[2] === 'view';
  const { setValue, watch, control } = useForm({
    defaultValues: {
      from_speciality_id: '',
      from_business_unit_id: '',
      from_sub_speciality_id: '',
      from_staff_id: '',
      speciality_id: '',
      business_unit_id: '',
      sub_speciality_id: '',
      staff_id: '',
      patient_id: '',
      note: '',
      service_order: '',
      comment: '',
    },
  });
  const { apptReferralObject, activityLogs } = useSelector((state) => state.AppointmentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  console.log(apptReferralObject?.apptReferralSingleObject);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aptLoading, setAptLoading] = useState(false);
  const [spList, setSpList] = useState([]);
  const [docList, setDocList] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [serviceOrderData, setServiceOrderData] = useState([]);
  const [aptSearch, setAptSearch] = useState('');

  useEffect(() => {
    if (!watch('staff_id')) {
      dispatch(removeReferralServicesAndPackagesApt({ isReset: true }));
    } else {
      dispatch(
        SearchPatientServiceOrder({
          patient_id: watch('patient_id')?.id,
          search: '',
          staff_id: watch('staff_id')?.id,
          business_unit_id: watch('business_unit_id')?.id,
          status: 'To Deliver and Bill',
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setServiceOrderData(data?.data);
          }
        });
    }
  }, [watch('staff_id')]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id) {
      dispatch(ViewApptReferral(id))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setValue('appt_id', data?.data?.parent_appointment_information);
            setValue('from_business_unit_id', data?.data?.from_business_unit_information || '');
            setValue('from_staff_id', data?.data?.from_staff_information || '');
            setValue('from_speciality_id', {
              id: data?.data?.from_speciality_information?.id || '',
              speciality_name: data?.data?.from_speciality_information?.name || '',
            });
            setValue('from_sub_speciality_id', data?.data?.from_sub_speciality_information || '');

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
            setValue('patient_id', data?.data?.patient_information);
            setValue('service_order', data?.data?.service_order);
            // handlePatientSearch();
            handleAptSearch();
            // services: services,
            // packages: packages,
          }
        });
    }
  }, []);

  const handleSpOpen = (bData) => {
    dispatch(BranchSpeciality(bData && bData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setSpList(data?.data);
        }
      });
  };

  const handleDoctor = (newValue, buType) => {
    const buID = buType === 'from' ? watch('from_business_unit_id')?.id : watch('business_unit_id')?.id;
    const sID = buType === 'from' ? watch('from_staff_id')?.id : watch('staff_id')?.id;
    const body = {
      speciality_id: newValue?.id || '',
      business_unit_id: buID || '',
    };
    dispatch(BranchSpecialityUser(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data && data?.data?.length > 0 && data?.data?.filter((doc) => doc?.id !== sID));
        }
      });
  };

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

  const handleAptSearch = React.useCallback(
    debounceFunc(() => {
      setAptLoading(true);
      return dispatch(
        PatientApptSearch({
          patient_id: watch('patient_id')?.id,
          search: aptSearchRef.current || '',
          staff_id: watch('staff_id') || '',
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

  const handleApptData = (newValue) => {
    setValue('appt_id', newValue);
    setValue(
      'from_business_unit_id',
      {
        id: newValue?.business_unit_id,
        name: newValue?.business_unit,
      } || null
    );
    setValue(
      'from_staff_id',
      {
        id: newValue?.staff_id,
        name: newValue?.doctor_name,
      } || null
    );
    setValue(
      'from_speciality_id',
      {
        id: newValue?.speciality_id,
        speciality_name: newValue?.speciality,
      } || null
    );
    setValue(
      'from_sub_speciality_id',
      {
        id: newValue?.sub_specialty_id,
        name: newValue?.sub_speciality,
      } || null
    );
  };

  const handleSubmitForm = () => {
    if (
      !watch('patient_id') ||
      !watch('from_business_unit_id') ||
      !watch('from_staff_id') ||
      !watch('business_unit_id') ||
      !watch('staff_id')
    ) {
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
      service_order: watch('service_order') || '',
      services: services,
      packages: packages,
      from_staff_id: watch('from_staff_id')?.id,
      from_business_unit_id: watch('from_business_unit_id')?.id,
      from_speciality_id: watch('from_speciality_id')?.id || '',
      from_sub_speciality_id: watch('from_sub_speciality_id')?.id || '',
      ...(id && { activity_log: activityLogs ?? '' }),
      status: 'Pending',
      comment: watch('comment') || '',
    };
    dispatch(id ? UpdateAppointmentReferral({ id, ...obj }) : SendAppointmentReferral(obj))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          navigate('/appointment-referrals');
        }
      });
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${option?.family_name || ''
  //     } - ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/appointment-referrals" />
          {t(
            id || disabledForView
              ? `Referral - ${apptReferralObject?.apptReferralSingleObject?.code || ''}`
              : 'Referral'
          )}
        </HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2} pt={1}>
          <Grid item xs={12} sm={6} md={3} xl={2}>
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
                    label={`${t('Patient')}*`}
                    placeholder="Search patient by name/ MRN/ Phone/ ID"
                  />
                );
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <MuiAutoComplete
              innerRef={aptSearchRef}
              name="appt_id"
              disabled={disabledForView || !watch('patient_id')}
              label={`${t('Select Appointment')}`}
              placeholder="Search..."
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
              changehandler={(newValue) => {
                handleApptData(newValue);
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'Appointment',
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: '',
                    })
                  );
                }
              }}
              endIcon={aptLoading && <CircularProgress color="inherit" size={20} />}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <Autocomplete
              name="Business Unit"
              disabled={disabledForView || watch('appt_id')?.id}
              options={logedinBusinessunitList || []}
              size="small"
              getOptionLabel={(option) => option?.name || ''}
              disableClearable
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={watch('from_business_unit_id')}
              onChange={(_, newValue) => {
                // reset();
                setValue('from_business_unit_id', newValue);
                setValue('from_speciality_id', '');
                setValue('from_sub_speciality_id', '');
                setValue('from_staff_id', '');
                dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'Businees Unit',
                      newLog: newValue?.name,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.business_unit_information?.name,
                    })
                  );
                }
                handleSpOpen(newValue);
              }}
              renderInput={(params) => (
                <TextField
                  label={`${t('From Business Unit')}`}
                  required
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <Autocomplete
              name="from_speciality_id"
              options={spList || []}
              size="small"
              disabled={disabledForView || !watch('from_business_unit_id') || watch('appt_id')?.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={watch('from_speciality_id')}
              onChange={(_, newValue) => {
                setValue('from_speciality_id', newValue || '');
                setValue('from_sub_speciality_id', newValue ? newValue?.sub_specialities[0] : '');

                setValue('from_staff_id', '');
                dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                if (newValue) {
                  handleDoctor(newValue, 'from');
                }
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'From Speciality ',
                      newLog: newValue?.name,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.from_speciality_information?.name,
                    })
                  );
                }
              }}
              renderInput={(params) => (
                <TextField label={t('From Speciality')} required focused {...params} placeholder="Choose" />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <Autocomplete
              name="from_staff_id"
              options={docList || []}
              size="small"
              getOptionLabel={(option) => option?.name || ''}
              getOptionDisabled={(option) => option?.id === watch('staff_id')?.id}
              value={watch('from_staff_id')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disabled={disabledForView || !watch('from_sub_speciality_id') || watch('appt_id')?.id}
              onChange={(_, newValue) => {
                setValue('from_staff_id', newValue);
                dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'From Staff ',
                      newLog: newValue?.name,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.from_staff_information?.name,
                    })
                  );
                }
              }}
              renderInput={(params) => (
                <TextField
                  label={t('From Practitioner')}
                  required
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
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
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'From Staff ',
                      newLog: newValue?.name,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.from_speciality_information?.name,
                    })
                  );
                }
                handleSpOpen(newValue);
              }}
              renderInput={(params) => (
                <TextField
                  label={`${t('To Business Unit')}`}
                  required
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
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
                  handleDoctor(newValue, 'To');
                }
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'From Staff ',
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.sub_speciality_information?.name,
                    })
                  );
                }
              }}
              renderInput={(params) => (
                <TextField label={t('To Speciality')} required focused {...params} placeholder="Choose" />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <Autocomplete
              name="staff_id"
              options={docList || []}
              size="small"
              getOptionLabel={(option) => option?.name || ''}
              getOptionDisabled={(option) => option?.id === watch('from_staff_id')?.id}
              value={watch('staff_id')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disabled={disabledForView || !watch('sub_speciality_id')}
              onChange={(_, newValue) => {
                setValue('staff_id', newValue);
                dispatch(handleReferralServicesAndPackagesApt({ check: 'empty' }));
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'From Staff ',
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.to_staff_information?.name,
                    })
                  );
                }
              }}
              renderInput={(params) => (
                <TextField
                  label={t('To Practitioner')}
                  required
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
            <Autocomplete
              name="service_order"
              options={serviceOrderData || []}
              size="small"
              getOptionLabel={(option) => option?.name || ''}
              value={watch('service_order')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disabled={!watch('patient_id') || watch('appt_id')}
              onChange={(_, newValue) => {
                setValue('service_order', newValue);
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'Service Order ',
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.service_order || '',
                    })
                  );
                }
              }}
              renderInput={(params) => (
                <TextField
                  label={t('Select Service Order')}
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              disabled={disabledForView}
              name="note"
              label={t('Note')}
              required={false}
              control={control}
              changehandler={(newValue) => {
                if (id) {
                  dispatch(
                    handleReferralsLogs({
                      check: 'addUpdate',
                      id: 'Note',
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: apptReferralObject?.apptReferralObject?.Note,
                    })
                  );
                }
              }}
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
                onClick={() => setShow(true)}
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
        <Grid item xs={12} marginTop sx={{ mt: 2 }}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleReferralsLogs({
                        check: 'addUpdate',
                        id: 'comment ',
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: '',
                      })
                    );
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
              {id && apptReferralObject?.apptReferralSingleObject?.log?.length > 0 && (
                <Box>
                  <ApptReferralsLogs logsData={apptReferralObject?.apptReferralSingleObject?.log} />
                </Box>
              )}
            </AccordionDetails>
          </AccordionStyle>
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

{
  /* <Grid item xs={12} sm={6} md={3} xl={2}>
<MuiTextField
  name="from_business_unit"
  label={t('From Business Unit')}
  required={false}
  control={control}
  fullWidth
  inputValue={watch('appt_id')?.business_unit || ''}
  disabled
  rules={{
    required: false,
  }}
/>
</Grid> */
}
