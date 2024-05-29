import { CircularProgress, Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import {
  handleSOReset,
  handleSOSelectedItems,
  handleServiceOrderStatus,
  handleUnallocateAmount,
} from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { GetSOStaff, SOStaffSp, ServiceOrderPatients } from '../../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import moment from 'moment';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';
import { fPatientName } from 'src/utils/formatPatientName';
import { useParams } from 'react-router-dom';

const PatientDetails = ({ control, watch, setValue, viewOnly }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { serviceOrderPatientList, soStaffList, soStaffSpList } = useSelector((state) => state?.ServiceOrderSlice);

  const [loading, setLoading] = useState(false);
  const [staffLoading, setStaffLoading] = useState(false);
  const [spLoading, setSpLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');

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
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    if (newValue?.iqama_id_no && newValue?.country_id && newValue?.phone) {
      dispatch(handleServiceOrderStatus(true));
      setValue('gender', newValue?.gender);
      setValue('country', newValue?.country_information?.name);
      setValue('iqama_id_no', newValue?.iqama_id_no);
      setValue('bill_type', newValue?.bill_type);
    } else {
      patientRef.current = '';
      setValue('patient_id', '');
      setEmptyPatientId(newValue?.id);
      setShow2(true);
    }
    dispatch(
      handleUnallocateAmount({
        check: 'empty',
      })
    );
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    setValue('receipt_amount', 0);
  };

  const handleOpenStaff = () => {
    if (soStaffList?.length === 0) {
      setStaffLoading(true);
      dispatch(GetSOStaff()).then(() => {
        setStaffLoading(false);
      });
    }
  };

  const handleStaffChange = (newValue) => {
    if (newValue) {
      setSpLoading(true);
      dispatch(
        SOStaffSp({
          date: '',
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          setSpLoading(false);
          if (data?.success && data?.data?.length > 0) {
            handleSpChange(data?.data[0]);
          }
        });
    } else {
      dispatch(
        handleSOReset({
          check: 'sp',
        })
      );
      handleSpChange(null);
    }

    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    setValue('receipt_amount', 0);
  };

  const handleSpChange = (newValue) => {
    setValue('sp', newValue);
    if (newValue) {
      if (newValue?.sub_specialities?.length > 0) setValue('sub_sp', newValue?.sub_specialities[0]);
      else setValue('sub_sp', null);
    } else {
      setValue('sub_sp', null);
    }
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    setValue('receipt_amount', 0);
  };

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
            disabled={viewOnly || id}
            label={t('Name')}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            placeholder="Search patient by Name/ MRN/ Phone/ ID"
            list={serviceOrderPatientList || []}
            getOptionLabel={(option) => fPatientName(option)}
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
            name="gender"
            label={t('Gender')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="country"
            label={t('Country')}
            disabled={true}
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
            name="staff_id"
            label={t('Practitioner')}
            isRequired={true}
            list={soStaffList || []}
            disabled={viewOnly || id}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            changehandler={(newValue) => handleStaffChange(newValue)}
            onOpen={() => handleOpenStaff()}
            endIcon={staffLoading && <CircularProgress color="inherit" size={20} />}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="sp"
            label={t('Speciality')}
            isRequired={true}
            disabled={viewOnly || id || !watch('staff_id')?.id}
            list={soStaffSpList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => handleSpChange(newValue)}
            endIcon={spLoading && <CircularProgress color="inherit" size={20} />}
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
