import { CircularProgress, Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import {
  handleFetchObj,
  handleSOReset,
  handleSOSelectedItems,
  handleServiceOrderStatus,
  handleUnallocateAmount,
} from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { GetSOStaff, SOStaffSp, ServiceOrderCustomers, ServiceOrderPatients } from '../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';
import { fPatientName } from 'src/utils/formatPatientName';
import { useParams } from 'react-router-dom';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';

const SOPatientDetail = ({ setValue, viewOnly }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { fetchObj, serviceOrderPatientList, soStaffList, soStaffSpList } = useSelector(
    (state) => state?.ServiceOrderSlice
  );
  // console.log({ fetchObj });

  const [loading, setLoading] = useState(false);
  const [staffLoading, setStaffLoading] = useState(false);
  const [spLoading, setSpLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');
  const [pSearch, setPSearch] = useState('');
  const [staffSearch, setStaffSearch] = useState('');
  const [specialitySearch, setSpecialitySearch] = useState('');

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
    if (newValue) {
      if (newValue?.iqama_id_no && newValue?.country_id && newValue?.phone) {
        dispatch(handleServiceOrderStatus(true));
        dispatch(
          handleFetchObj({
            check: 'changeValue',
            name: 'patient_id',
            value: newValue,
          })
        );
        if (newValue?.bill_type === 'Cash') {
          dispatch(ServiceOrderCustomers());
        } else if (newValue?.bill_type === 'Insurance') {
          dispatch(SinglePatientInsurance(newValue?.id));
        } else if (newValue?.bill_type === 'Credit') {
          dispatch(PatientCredit(newValue?.id));
        }
      } else {
        setEmptyPatientId(newValue?.id);
        setShow2(true);
      }
    } else {
      patientRef.current = '';
      dispatch(
        handleFetchObj({
          check: 'changeValue',
          name: 'patient_id',
          value: null,
        })
      );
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
      dispatch(
        handleFetchObj({
          check: 'changeValue',
          name: 'staff_id',
          value: newValue,
        })
      );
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
        handleFetchObj({
          check: 'changeValue',
          name: 'staff_id',
          value: null,
        })
      );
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
    if (newValue) {
      dispatch(
        handleFetchObj({
          check: 'changeValue',
          name: 'specialty_id',
          value: newValue,
        })
      );
      if (newValue?.sub_specialities?.length > 0) {
        dispatch(
          handleFetchObj({
            check: 'changeValue',
            name: 'sub_specialty_id',
            value: newValue?.sub_specialities[0],
          })
        );
      } else {
        dispatch(
          handleFetchObj({
            check: 'changeValue',
            name: 'sub_specialty_id',
            value: null,
          })
        );
      }
    } else {
      dispatch(
        handleFetchObj({
          check: 'changeValue',
          name: 'specialty_id',
          value: null,
        })
      );
      dispatch(
        handleFetchObj({
          check: 'changeValue',
          name: 'sub_specialty_id',
          value: null,
        })
      );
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
            // disableClearable={true}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            placeholder="Search patient by Name/ MRN/ Phone/ ID"
            list={serviceOrderPatientList || []}
            getOptionLabel={(option) => fPatientName(option)}
            inputValue={pSearch || ''}
            onInputChange={(newValue) => {
              setPSearch(newValue);
              patientRef.current = newValue;
            }}
            value={fetchObj?.patient_id}
            changehandler={(newValue) => handlePatient(newValue)}
            handleKeyDown={(e) => handlePatientSearch(e)}
            endIcon={loading && <CircularProgress color="inherit" size={20} />}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('Gender')} disabled={true} inputValue={fetchObj?.patient_id?.gender || ''} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('Country')}
            disabled={true}
            inputValue={fetchObj?.patient_id?.country_information?.name || fetchObj?.patient_id?.name || ''}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('Iqama/ID')} disabled={true} inputValue={fetchObj?.patient_id?.iqama_id_no || ''} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('Bill Type')} disabled={true} inputValue={fetchObj?.patient_id?.bill_type || ''} />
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
            inputValue={staffSearch || ''}
            onInputChange={(newValue) => setStaffSearch(newValue)}
            value={fetchObj?.staff_id}
            changehandler={(newValue) => handleStaffChange(newValue)}
            onOpen={() => handleOpenStaff()}
            endIcon={staffLoading && <CircularProgress color="inherit" size={20} />}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="specialty_id"
            label={t('Speciality')}
            isRequired={true}
            disabled={viewOnly || id || !fetchObj?.staff_id?.id}
            list={soStaffSpList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || option?.name || ''}
            inputValue={specialitySearch || ''}
            onInputChange={(newValue) => setSpecialitySearch(newValue)}
            value={fetchObj?.specialty_id}
            changehandler={(newValue) => handleSpChange(newValue)}
            endIcon={spLoading && <CircularProgress color="inherit" size={20} />}
          />
        </Grid>
      </Grid>
      <PatientFileCheckModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />
    </>
  );
};

export default SOPatientDetail;
