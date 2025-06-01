import { CircularProgress, Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { ServiceOrderPatients } from '../../../../billing-new/service-orders/config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import { fPatientName } from 'src/utils/formatPatientName';
import { useLocation, useParams } from 'react-router-dom';
import Label from 'src/components/Label';
import { fNumber } from 'src/utils/formatNumber';
import ApptInValidPatientModal, {
  pGenSettingFunc,
} from 'src/features/schedules/add-update-appt/appt-details/ApptInValidPatientModal';

const SalesPatientCustomer = ({ watch, setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);

  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [pSearch, setPSearch] = useState('');
  const [emptyPatientId, setEmptyPatientId] = useState(null);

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
      const checks = pGenSettingFunc(patientRequiredFieldsSett, newValue);
      const missing = checks?.filter(({ exists }) => !exists).map(({ label }) => label);
      setLoading(false);
      if (missing?.length > 0) {
        setEmptyPatientId({
          pId: newValue?.id,
          filterReqList: missing,
        });
        setValue('patient_id', '');
        setShow2(true);
      } else {
        setValue('patient_id', newValue);
      }
    } else {
      setValue('patient_id', null);
    }
  };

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
          value={watch('patient_id')}
          changehandler={(newValue) => handlePatient(newValue)}
          handleKeyDown={(e) => handlePatientSearch(e)}
          endIcon={loading && <CircularProgress color="inherit" size={20} />}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField label={t('gender')} disabled={true} inputValue={watch('patient_id')?.gender || ''} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField label={t('id_iqama_no')} disabled={true} inputValue={watch('patient_id')?.iqama_id_no || ''} />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('country')}
          disabled={true}
          inputValue={watch('patient_id')?.country_information?.name || watch('patient_id')?.name || ''}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <MuiTextField
          label={t('advance_amt')}
          disabled={true}
          inputValue={fNumber(watch('patient_id')?.advance_amount || 0)}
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
          inputValue={fNumber(watch('patient_id')?.due_amount || 0)}
          sx={{
            '& .MuiOutlinedInput-input.Mui-disabled': {
              color: 'red',
              WebkitTextFillColor: 'red',
            },
          }}
        />
      </Grid>
      {show2 && <ApptInValidPatientModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />}
    </>
  );
};

export default SalesPatientCustomer;
