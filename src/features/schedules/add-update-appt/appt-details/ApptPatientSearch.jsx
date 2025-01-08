import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { Box, CircularProgress, Dialog, IconButton, Snackbar } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { PatientApptCheck, SearchApptPatient } from '../config/AddUpdateApptApi';
import ApptInValidPatientModal from './ApptInValidPatientModal';
import { handleBillPackageService } from '../config/AddUpdateApptSlice';
import { fTime24 } from 'src/utils/formatTime';
import moment from 'moment';
import { toast } from 'react-toastify';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import Label from 'src/components/Label';
import { Close } from '@mui/icons-material';
import StyledDialog from './StyledDialog';

const ApptPatientSearch = ({ tempPatient, control, setValue, watch, isapptEdit }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { apptPatientSearchList, consulServiceObj, singleApptData, waitingReqData } = useSelector(
    (state) => state.AddUpdateApptSlice
  );


  console.log( watch('patient_id')?.comment )

  
  // const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);
  const [isShow, setShow] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');
  const [open, setOpen] = useState(false);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (searchRef.current) {
        setLoading(true);
        return dispatch(SearchApptPatient(searchRef.current)).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    []
  );

  const isPatientavailed = (pId) => {
    const body = {
      start_time: fTime24(watch('start_time')),
      end_time: fTime24(watch('end_time')),
      appointment_id: singleApptData?.id || '',
      appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
      patient_id: pId,
    };
    if (watch('date') && watch('start_time') && pId) {
      dispatch(PatientApptCheck(body));
    }
  };

  const handlePatient = (newValue) => {
    setLoading(false);
    var current_date = new Date(watch('date')).getTime();
    var exp_date = new Date(selectedPatientInsurance?.expiry_date).getTime();

    isPatientavailed(newValue?.id);

    if (!newValue) return setValue('patient_id', null);
    else if (!newValue?.iqama_id_no || !newValue?.country_id || !newValue?.phone) {
      setEmptyPatientId(newValue?.id);
      setValue('patient_id', '');
      setShow(true);
    } else {
      if (newValue?.bill_type === 'Insurance') {
        if (current_date > exp_date) {
          setValue('patient_type', 'Cash');
          toast.warn('Insurance expired.');
        } else {
          setValue('patient_type', newValue?.bill_type || '');
          dispatch(SinglePatientInsurance(newValue?.id));
        }
      } else if (newValue?.bill_type === 'Credit') {
        setValue('patient_type', newValue?.bill_type || '');
        dispatch(PatientCredit(newValue?.id));
      } else {
        setValue('patient_type', newValue?.bill_type || '');
      }
      setValue('patient_id', newValue);
      dispatch(
        handleBillPackageService({
          check: 'remove',
          item: consulServiceObj,
        })
      );
      dispatch(
        handleBillPackageService({
          check: 'empty',
          item: consulServiceObj,
        })
      );
      setValue('charge_consultation', false);
      setValue('allow_sms', newValue?.patient_settings?.allow_sms);
      setValue('send_email', newValue?.patient_settings?.allow_email);
      if (newValue?.comment) {
        setOpen(true);
      } else {
        setOpen(false);
      }
    }
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  // const PName = (option) => {
  //   return (
  //     <div>
  //       <div>
  //         {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''} {option?.family_name || ''}
  //       </div>
  //       <div>
  //         {option?.iqama_id_no || ''} | {option?.phone || ''}{' '}
  //         {option?.patient_settings?.in_active && (
  //           <Label variant="outlined" color="error" className="lableStyle">
  //             Inactive
  //           </Label>
  //         )}
  //       </div>
  //     </div>
  //   );
  // };
  const pName = (i) =>
    i?.patient_mrn
      ? `${i?.patient_mrn} - ${i?.first_name || ''} ${i?.middle_name || ''} ${i?.family_name || ''} | ${i?.iqama_id_no || ''} | ${i?.phone || ''}`
      : '';

  return (
    <>
      <MuiAutoComplete
        name="patient_id"
        label={t('patient')}
        placeholder={t('search_patient_by_placeholder')}
        loading={loading}
        isRequired={!tempPatient}
        disabled={singleApptData?.id || waitingReqData?.id || tempPatient || isapptEdit}
        getOptionDisabled={(option) => option?.patient_settings?.in_active || false}
        list={apptPatientSearchList}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => pName(option) || ''}
        renderOption={(props, option, { inputValue }) => {
          return (
            <li {...props} key={option?.id}>
              <div>
                <div>
                  {option?.patient_mrn} - {option?.first_name || ''} {option?.middle_name || ''}{' '}
                  {option?.family_name || ''}
                </div>
                <div>
                  {option?.iqama_id_no || ''} | {option?.phone || ''}{' '}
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
        onInputChange={(newValue) => (searchRef.current = newValue)}
        handleKeyDown={(e) => handlePatientSearch(e)}
        // value={searchObj}
        changehandler={(newValue) => handlePatient(newValue)}
        endIcon={loading && <CircularProgress color="inherit" size={20} />}
        control={control}
        rules={{
          required: !tempPatient,
        }}
      />

      {isShow && <ApptInValidPatientModal open={isShow} close={() => setShow(false)} emptyPatientId={emptyPatientId} />}
      {/* <Snackbar
        sx={{
          '.MuiSnackbarContent-root': {
            backgroundColor: '#5fc024',
          },
        }}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message={watch('patient_id')?.comment}
      /> */}
      <StyledDialog open={open} handleClose={handleClose}>
        {watch('patient_id')?.comment}
      </StyledDialog>
    </>
  );
};

export default ApptPatientSearch;
