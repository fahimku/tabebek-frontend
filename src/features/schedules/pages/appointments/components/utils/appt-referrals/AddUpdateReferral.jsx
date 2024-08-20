import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Button,
  Grid,
  IconButton,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { sectionAccStyle } from 'src/features/patients/utils/patient-treatmentnotes/add-update-patient-treatment-note/AddPatientTreatmentNote';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { GetClassDocs, GetClassSpeciality } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { useDispatch } from 'react-redux';
import { getDateFormate, getToday } from 'src/constants/helper';
import BillingServicesPackagesModal from 'src/features/schedules/pages/appointments/components/utils/blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import ReferralServicesAndPackagesModal from './ReferralServicesAndPackagesModal';
import ReferralServicesAndPackagesTable from './ReferralServicesAndPackagesTable';
import { useLocation } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  handleReferralObject,
  removeTreatmentSelectedServicesAndPackages,
  resetReferral,
} from 'src/features/clinical/config/ClinicalSlice';
import { Controller, useForm } from 'react-hook-form';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { toast } from 'react-toastify';
import { SendAppointmentReferral, UpdateAppointmentReferral } from 'src/features/clinical/config/ClinicalApi';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import i18n from 'src/i18n/i18n';
import { CalendarSpStaff, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';

const AddUpdateReferral = ({ setShowForm, ReferralList }) => {
  const dispatch = useDispatch();

  const {
    handleSubmit,
    control: formControl,
    setValue,
    watch,
    control,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      speciality_id: '',
      sub_speciality_id: '',
      start_time: '',
      end_time: '',
      staff_id: '',
      note: '',
    },
  });
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj, referralObject } = useSelector((state) => state.ClinicalSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const [show, setShow] = useState(false);
  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  const handleSubSpChange = (newValue) => {
    handleReferralObjectRdx({ type: 'sub_speciality_id', value: newValue });
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: getDateFormate(getToday()),
      section: 'Referral',
    };
    dispatch(GetClassDocs(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data);
        }
      });
  };

  useEffect(() => {
    if (!watch('staff_id')) {
      dispatch(removeTreatmentSelectedServicesAndPackages({ isReset: true }));
    }
  }, [watch('staff_id')]);

  const handleSpOpen = (bData) => {
    if (!userData.user_settings.across_specialty_referral) {
      const body = {
        practitioner_id: userData?.id,
        allow_multiple_appointments: 0,
        date: moment().format('DD-MM-YYYY'),
      };
      dispatch(CalendarSpStaff(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSpList(data?.data);
          }
        });
    } else {
      const body = {
        user_id: userData?.id,
        business_unit_id: bData && bData?.id,
      };
      dispatch(GetClassSpeciality(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSpList(data?.data);
          }
        });
    }
  };

  const handleAssignServices = () => {
    setShow(true);
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  const handleReferralObjectRdx = (args) => {
    dispatch(handleReferralObject(args));
  };

  const handleSubmitForm = () => {
    if (
      !referralObject.business_unit_id ||
      !referralObject.speciality_id ||
      !referralObject.sub_speciality_id ||
      !referralObject.staff_id
    ) {
      return toast.warn('please fill all fields.');
    } else if (
      referralObject?.referralServicesAndPackages &&
      referralObject?.referralServicesAndPackages.length === 0
    ) {
      return toast.warn('please Select Services and packages.');
    }
    const packages = [];
    const services =
      referralObject?.referralServicesAndPackages &&
      referralObject?.referralServicesAndPackages.length > 0 &&
      referralObject?.referralServicesAndPackages.filter(({ type, quantity, id }) => {
        if (type === 'Package') {
          packages.push({ id, quantity });
        } else {
          return { id, quantity };
        }
      });
    const obj = {
      business_unit_id: referralObject?.business_unit_id?.id || '',
      staff_id: referralObject?.staff_id?.id || '',
      speciality_id: referralObject?.speciality_id?.id || '',
      sub_speciality_id: referralObject?.sub_speciality_id?.id || '',
      note: referralObject?.note || '',
      appointment_id: aptId,
      patient_id: SingleAptClinicObj?.id,
      bill_type: SingleAptClinicObj?.patient_type,
      services: services,
      packages: packages,
    };
    dispatch(
      referralObject.id ? UpdateAppointmentReferral({ id: referralObject?.id, ...obj }) : SendAppointmentReferral(obj)
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(ReferralList(aptId));
          dispatch(resetReferral());
          setShowForm(false);
        }
      });
  };

  useEffect(() => {
    dispatch(CalendarStaff())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setDocList(data.data);
          if (referralObject.staff_id) {
            setValue('staff_id', data?.data[0] || '');
            handleReferralObjectRdx({
              type: 'staff_id',
              value: data?.data.find((v) => v?.id === referralObject?.staff_id?.id),
            });
          } else {
            setValue('staff_id', data?.data[0] || '');
            handleReferralObjectRdx({ type: 'business_unit_id', value: logedinBusinessunitList[0] });
            handleReferralObjectRdx({ type: 'staff_id', value: data?.data[0] });
            handleReferralObjectRdx({ type: 'speciality_id', value: null });
            handleReferralObjectRdx({ type: 'sub_speciality_id', value: null });
          }
          // const index = data?.data?.findIndex((i) => i?.id === singleBulkData?.staff_information?.id);
          dispatch(
            CalendarSpStaff({
              date: moment().format('DD-MM-YYYY'),
              practitioner_id: data?.data[0]?.id,
              allow_multiple_appointments: data?.data[0]?.allow_multiple_appointments,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setSpList(data?.data);
                if (referralObject.staff_id) {
                  const selectedSp = data?.data.find((v) => v?.id === referralObject?.speciality_id?.id);
                  handleReferralObjectRdx({ type: 'speciality_id', value: selectedSp });
                  handleReferralObjectRdx({ type: 'sub_speciality_id', value: selectedSp?.sub_specialities[0] });
                  setValue('speciality_id', selectedSp || '');
                  setValue('sub_speciality_id', selectedSp?.sub_specialities[0] || '');
                } else {
                  handleReferralObjectRdx({ type: 'sub_speciality_id', value: data?.data[0]?.sub_specialities[0] });
                  setValue('speciality_id', data?.data[0] || '');
                  setValue('sub_speciality_id', data?.data[0]?.sub_specialities[0] || '');
                  handleReferralObjectRdx({ type: 'speciality_id', value: data?.data[0] });
                }
              }
            });
        }
      });
  }, []);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              {/* <GoBack to="/services/list" /> */}
              {i18n.dir() === 'ltr' ? (
                <ArrowBackIcon
                  onClick={() => {
                    setShowForm(false);
                    dispatch(resetReferral());
                  }}
                  sx={{ width: '18px', mr: 1 }}
                />
              ) : (
                <ArrowForwardIcon
                  onClick={() => {
                    setShowForm(false);
                    dispatch(resetReferral());
                  }}
                />
              )}
              {/* {id ? t('Update Service') : t('Add Service')} */}
              {t(referralObject?.id ? 'Update Referral' : 'Add Referral')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Autocomplete
            name="Business Unit"
            options={logedinBusinessunitList || []}
            size="small"
            getOptionLabel={(option) => option?.name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            value={referralObject.business_unit_id}
            onChange={(_, newValue) => {
              handleReferralObjectRdx({ type: 'speciality_id', value: null });
              handleReferralObjectRdx({ type: 'staff_id', value: null });
              handleReferralObjectRdx({ type: 'sub_speciality_id', value: null });
              handleReferralObjectRdx({ type: 'business_unit_id', value: newValue });
              handleSpOpen(newValue);
            }}
            renderInput={(params) => (
              <TextField
                label={t('Business Unit')}
                InputLabelProps={{ shrink: true }}
                {...params}
                autoFocus
                placeholder="Choose"
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            getOptionLabel={(option) => option.name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            changehandler={(newValue) => {
              dispatch(
                CalendarSpStaff({
                  date: moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue?.id,
                  allow_multiple_appointments: newValue?.allow_multiple_appointments,
                })
              )
                .unwrap()
                .then(({ data, success }) => {
                  if (success) setValue('speciality_id', data.data[0] || '');
                });
            }}
            list={docList || []}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            disabled={!watch('staff_id')}
            disableClearable={true}
            list={spList || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            // changehandler={(newValue) => {
            //   dispatch(
            //     handleTableChange({
            //       check: 'removeAll',
            //     })
            //   );
            // }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        {/* <Grid item xs={12} md={6}>
            <Autocomplete
              name="speciality_id"
              options={spList || []}
              size="small"
              disabled={!referralObject.business_unit_id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={referralObject.speciality_id}
              onChange={(_, newValue) => {
                handleReferralObjectRdx({ type: 'speciality_id', value: newValue });
                handleReferralObjectRdx({ type: 'staff_id', value: null });
                handleReferralObjectRdx({ type: 'sub_speciality_id', value: null });
                setSubSpList(newValue?.sub_specialities);
              }}
              renderInput={(params) => (
                <TextField
                  label={t('Speciality')}
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              name="sub_speciality_id"
              options={subSpList || []}
              size="small"
              disabled={!referralObject.speciality_id}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={referralObject.sub_speciality_id}
              onChange={(_, newValue) => handleSubSpChange(newValue)}
              renderInput={(params) => (
                <TextField
                  label={t('Sub Speciality')}
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              name="staff_id"
              options={docList || []}
              size="small"
              getOptionLabel={(option) => option?.name || ''}
              value={referralObject.staff_id}
              disabled={!referralObject.sub_speciality_id}
              onChange={(_, newValue) => handleReferralObjectRdx({ type: 'staff_id', value: newValue })}
              renderInput={(params) => (
                <TextField
                  label={t('Practitioner')}
                  focused
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  placeholder="Choose"
                />
              )}
            />
          </Grid> */}

        <Grid item xs={12}>
          <TextField
            multiline
            fullWidth
            label={t('Note')}
            rows={3.4}
            focused
            value={referralObject.note}
            InputLabelProps={{
              shrink: true,
            }}
            onChange={(e) => {
              handleReferralObjectRdx({ type: 'note', value: e.target.value });
            }}
            size="small"
          />
        </Grid>
        <Grid item xs={12} display={'flex'}>
          <Button
            disabled={!referralObject.staff_id}
            variant="outlined"
            type="button"
            size="small"
            marginLeft="auto"
            sx={{ textTransform: 'capitalize' }}
            startIcon={<AddIcon />}
            onClick={() => handleAssignServices()}
          >
            Services
          </Button>
        </Grid>
        <Grid item xs={12}>
          <ReferralServicesAndPackagesTable />
        </Grid>
      </Grid>

      {show && (
        <ReferralServicesAndPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={SingleAptClinicObj?.patient_type}
          isAdded={handleAdded}
        />
      )}
      <Grid item xs={12} display={'flex'} mt={2}>
        <MuiSubmitBtn
          text="Save"
          variant="contained"
          // disabled={!watch('staff_id')}
          width="6rem"
          type="button"
          marginLeft="auto"
          onClick={() => handleSubmitForm()}
        />
      </Grid>
    </>
  );
};

export default AddUpdateReferral;
