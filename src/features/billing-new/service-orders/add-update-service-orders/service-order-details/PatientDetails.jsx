import { CircularProgress, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleSOSubSpList, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { GetServiceOrderDoctors, GetServiceOrderSpeciality, ServiceOrderPatients } from '../../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { handleAppointmentData } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';

const PatientDetails = ({ control, watch, setValue, viewOnly }) => {
  const dispatch = useDispatch();
  const patientRef = useRef('');
  const fetchRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { serviceOrderPatientList, serviceOrderSpList, serviceOrderSubSpList, serviceOrderDoctorList } = useSelector(
    (state) => state?.ServiceOrderSlice
  );

  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(
      GetServiceOrderSpeciality({
        user_id: userData?.id,
        business_unit_id: userData?.default_login_business_unit_id,
      })
    );
  }, []);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(ServiceOrderPatients(patientRef.current))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      }
      // else {
      //   toast.warn('Please select pary first.');
      // }
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    if (newValue?.iqama_id_no && newValue?.country_id && newValue?.phone) {
      dispatch(handleServiceOrderStatus(true));
      setValue('iqama_id_no', newValue?.iqama_id_no);
      setValue('bill_type', newValue?.bill_type);
    } else {
      // toast.warn('Patient file is not complete.');
      // setSearch('');
      patientRef.current = '';
      setValue('patient_id', '');
      setEmptyPatientId(newValue?.id);
      // toast.warn('Please complate patient file first.');
      setShow2(true);
    }
  };

  const handleSpChange = (newValue) => {
    handleSubSpChange(newValue?.sub_specialities[0]);
    dispatch(handleSOSubSpList(newValue?.sub_specialities));
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    setValue('sub_sp', newValue);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: moment(new Date()).format('DD-MM-YYYY'),
    };
    if (newValue) {
      dispatch(GetServiceOrderDoctors(body));
    }
  };

  const handleStaffChange = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'fill',
        newObj: {
          specialty_id: watch('sp')?.id,
          sub_specialty_id: watch('sub_sp')?.id,
          staff_id: newValue || '',
          patient_id: watch('patient_id') || '',
        },
      })
    );
  };

  const pName = (option) =>
    option
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        }  ${option?.iqama_id_no || ''}  ${option?.phone || ''}`
      : '';

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            ref={patientRef}
            name="patient_id"
            // disabled={!watch('party_name')?.id}
            disabled={viewOnly}
            label={t('Name')}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            placeholder="Search patient by Name/ MRN/ Phone/ ID"
            list={serviceOrderPatientList || []}
            getOptionLabel={(option) => pName(option)}
            onInputChange={(newValue) => {
              patientRef.current = newValue;
            }}
            changehandler={(newValue) => handlePatient(newValue)}
            handleKeyDown={(e) => handlePatientSearch(e)}
            endIcon={loading && <CircularProgress color="inherit" size={20} />}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="iqama_id_no"
            label={t('Iqama/ID')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="bill_type"
            label={t('Bill Type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="sp"
            label={t('Speciality')}
            isRequired={true}
            disabled={viewOnly}
            list={serviceOrderSpList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => handleSpChange(newValue)}
            // onOpen={() => handleSpOpen()}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="sub_sp"
            label={t('Sub Speciality')}
            isRequired={true}
            list={serviceOrderSubSpList || []}
            disabled={!watch('sp') || viewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleSubSpChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            isRequired={true}
            list={serviceOrderDoctorList || []}
            disabled={!watch('sub_sp') || viewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleStaffChange(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
      </Grid>
      <PatientFileCheckModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />
    </>
  );
};

export default PatientDetails;
