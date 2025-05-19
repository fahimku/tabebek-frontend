import { CircularProgress, Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { ServiceOrderPatients } from '../../../../billing-new/service-orders/config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';
import { fPatientName } from 'src/utils/formatPatientName';
import { useLocation, useParams } from 'react-router-dom';
import { PatientCredit } from 'src/features/patients/config/PatientApi';
import Label from 'src/components/Label';
import { fNumber } from 'src/utils/formatNumber';

const SalesPatientCustomer = ({ setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient, serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);

  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');
  const [pSearch, setPSearch] = useState('');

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

  const pCash = () => {
    // dispatch(ServiceOrderCustomers());
  };

  const pIns = (pID, newValue) => {};

  const pCredit = (pID) => {
    dispatch(PatientCredit(pID));
  };

  const handlePatient = (newValue) => {};

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          ref={patientRef}
          name="patient_id"
          disabled={viewOnly || id}
          label={t('name')}
          // disableClearable={true}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
          placeholder={t('search_patient_by_placeholder')}
          list={serviceOrderPatientList || []}
          getOptionLabel={(option) => fPatientName(option)}
          renderOption={(props, option, { inputValue }) => {
            return (
              <li {...props} key={option?.id}>
                <div>
                  <div>
                    {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}
                    {option?.family_name || ''}
                  </div>
                  <div>
                    {option?.iqama_id_no || ''} | {option?.phone || ''}
                    {option?.patient_settings?.in_active && (
                      <Label variant="outlined" color="error" className="lableStyle">
                        Inactive
                      </Label>
                    )}
                  </div>
                </div>
              </li>
            );
          }}
          inputValue={pSearch || ''}
          onInputChange={(newValue) => {
            setPSearch(newValue);
            patientRef.current = newValue;
          }}
          value={soPatient?.patient_id}
          changehandler={(newValue) => handlePatient(newValue)}
          handleKeyDown={(e) => handlePatientSearch(e)}
          endIcon={loading && <CircularProgress color="inherit" size={20} />}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField label={t('gender')} disabled={true} inputValue={soPatient?.patient_id?.gender || ''} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField label={t('id_iqama_no')} disabled={true} inputValue={soPatient?.patient_id?.iqama_id_no || ''} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('country')}
          disabled={true}
          inputValue={soPatient?.patient_id?.country_information?.name || soPatient?.patient_id?.name || ''}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('advance_amt')}
          disabled={true}
          inputValue={fNumber(soPatient?.patient_id?.advance_amount || 0)}
          sx={{
            '& .MuiOutlinedInput-input.Mui-disabled': {
              color: 'green',
              WebkitTextFillColor: 'green',
            },
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('due_amt')}
          disabled={true}
          inputValue={fNumber(soPatient?.patient_id?.due_amount || 0)}
          sx={{
            '& .MuiOutlinedInput-input.Mui-disabled': {
              color: 'red',
              WebkitTextFillColor: 'red',
            },
          }}
        />
      </Grid>
      <PatientFileCheckModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />
    </>
  );
};

export default SalesPatientCustomer;
