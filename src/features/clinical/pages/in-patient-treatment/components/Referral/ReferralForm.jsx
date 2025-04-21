import { Autocomplete, Button, Grid, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import ReferralServicesAndPackagesModal from './ReferralServicesAndPackagesModal';
import ReferralServicesAndPackagesTable from './ReferralServicesAndPackagesTable';
import { useLocation } from 'react-router-dom';
import {
  handleReferralObject,
  handleReferralServicesAndPackages,
  removeTreatmentSelectedServicesAndPackages,
  resetReferral,
} from 'src/features/clinical/config/ClinicalSlice';
import { useForm } from 'react-hook-form';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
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

const ReferralForm = ({ setShowForm, ReferralList }) => {
  const dispatch = useDispatch();

  const { watch } = useForm({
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
  const [docList, setDocList] = useState([]);

  const handleDoctor = (newValue) => {
    const body = {
      speciality_id: newValue?.id || '',
      business_unit_id: referralObject.business_unit_id?.id || '',
    };
    dispatch(BranchSpecialityUser(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDocList(data?.data && data?.data.length > 0 && data?.data.filter((doc) => doc.id !== userData.id));
          // setDocList(data?.data);
        }
      });
  };

  useEffect(() => {
    if (!watch('staff_id')) {
      dispatch(removeTreatmentSelectedServicesAndPackages({ isReset: true }));
    } else {
      handleSpOpen(referralObject.business_unit_id);
      handleDoctor(referralObject.speciality_id);
    }
  }, [watch('staff_id')]);

  useEffect(() => {
    if (referralObject.business_unit_id) {
      handleSpOpen(referralObject.business_unit_id);
      handleDoctor(referralObject.speciality_id);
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
    if (!referralObject.business_unit_id) {
      return toast.warn('please Select Business Unit.');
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
      from_business_unit_id: SingleAptClinicObj?.business_unit_id || '',
      staff_id: referralObject?.staff_id?.id || '',
      from_staff_id: SingleAptClinicObj?.staff_id || '',
      speciality_id: referralObject?.speciality_id?.id || '',
      from_speciality_id: SingleAptClinicObj?.speciality_id || '',
      sub_speciality_id: referralObject?.sub_specialty_id || '',
      from_sub_speciality_id: SingleAptClinicObj?.sub_speciality_id || '',
      note: referralObject?.note || '',
      appointment_id: aptId,
      patient_id: SingleAptClinicObj?.id,
      bill_type: SingleAptClinicObj?.patient_type,
      services: services,
      packages: packages,
      status: 'Pending',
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

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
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

              {t(referralObject?.id ? 'update_referral' : 'add_referral')}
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
              dispatch(handleReferralServicesAndPackages({ type: 'empty' }));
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
        <Grid item xs={12} md={6}>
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
              handleReferralObjectRdx({ type: 'sub_speciality_id', value: newValue?.sub_specialities[0] });
              handleReferralObjectRdx({ type: 'staff_id', value: null });
              dispatch(handleReferralServicesAndPackages({ type: 'empty' }));
              if (newValue) {
                handleDoctor(newValue);
              }
            }}
            renderInput={(params) => <TextField label={t('Speciality')} focused {...params} placeholder="Choose" />}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Autocomplete
            name="staff_id"
            options={docList || []}
            size="small"
            getOptionLabel={(option) => option?.name || ''}
            value={referralObject.staff_id}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionDisabled={(option) => option?.id == SingleAptClinicObj?.staff_id || false}
            disabled={!referralObject.sub_speciality_id}
            onChange={(_, newValue) => {
              handleReferralObjectRdx({ type: 'staff_id', value: newValue });
              dispatch(handleReferralServicesAndPackages({ type: 'empty' }));
            }}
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
        </Grid>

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

export default ReferralForm;
