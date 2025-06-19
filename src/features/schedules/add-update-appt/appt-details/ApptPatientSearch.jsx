import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { CircularProgress, Divider, Typography } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { PatientApptCheck, SearchApptPatient } from '../config/AddUpdateApptApi';
import ApptInValidPatientModal, { pGenSettingFunc } from './ApptInValidPatientModal';
import { handleBillPackageService } from '../config/AddUpdateApptSlice';
import { fTime24 } from 'src/utils/formatTime';
import moment from 'moment';
import { toast } from 'react-toastify';
import { GetPatientComments, PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import Label from 'src/components/Label';
import StyledDialog from './StyledDialog';
import ShowBtnComment from './ShowBtnComment';

const ApptPatientSearch = ({ tempPatient, control, setValue, watch }) => {
  const dispatch = useDispatch();
  const searchRef = useRef('');
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { selectedPatientInsurance, patientCommentsList } = useSelector((state) => state.PatientSlice);
  const { apptPatientSearchList, consulServiceObj, singleApptData, waitingReqData, apptStatusList, apptModal } =
    useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_information } = roleHasPermissionList;
  const statusObj = apptStatusList?.find((i) => i?.id == singleApptData?.appointment_status);
  let isapptEdit = !appointment_information?.edit || statusObj?.no_edit;

  // const [searchObj, setSearchObj] = useState();
  const [loading, setLoading] = useState(false);
  const [isShow, setShow] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState(null);
  const [allComments, setAllComments] = useState([]);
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
      staff_id: watch('staff_id')?.id || '',
    };
    if (watch('date') && watch('start_time') && pId) {
      dispatch(PatientApptCheck(body));
    }
  };

  const handlePatient = (newValue) => {
    if (newValue) {
      var checks = pGenSettingFunc(patientRequiredFieldsSett, newValue);
      var missing = checks?.filter(({ exists }) => !exists).map(({ label }) => label);
      setLoading(false);
      var current_date = new Date(watch('date')).getTime();
      var exp_date = new Date(selectedPatientInsurance?.expiry_date).getTime();

      isPatientavailed(newValue?.id);

      if (missing?.length > 0) {
        setEmptyPatientId({
          pId: newValue?.id,
          filterReqList: missing,
        });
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
        setValue('send_whatsapp', newValue?.patient_settings?.allow_whatsapp);
        if (newValue?.comment) {
          setOpen(true);
        } else {
          setOpen(false);
        }
      }
    } else {
      setValue('patient_id', null);
    }
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  const handleGetAllComment = () => {
    const body = {
      start_point: 0,
      limit: 100000,
      patient_id: watch('patient_id')?.id || '',
      updated_by_id: watch('updated_by_id') || '',
      created_by_id: watch('created_by_id') || '',
      start_date: null,
      end_date: null,
      status: true,
    };
    dispatch(GetPatientComments(body));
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
      ? `${i?.patient_mrn} - ${i?.first_name || ''} ${i?.middle_name || ''} ${i?.family_name || ''} | ${i?.iqama_id_no || ''} | ${i?.phone || ''} | ${i?.email || ''} `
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
                  {/* <span
                    style={{
                      // display: 'none',
                    }}
                  >
                    {option?.email || ''}
                  </span> */}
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
      <ShowBtnComment watch={watch} setOpen={setOpen} open={open} onClick={handleGetAllComment} />

      <StyledDialog open={open} setOpen={setOpen}>
        {patientCommentsList?.length > 0 ? (
          patientCommentsList?.map((item, index) => (
            <React.Fragment key={item.id || index}>
              <Typography variant="body1">{item.comment}</Typography>
              {index < patientCommentsList.length - 1 && <Divider sx={{ mt: 1, mb: 1 }} />}
            </React.Fragment>
          ))
        ) : (
          <Typography variant="caption">No Comment</Typography>
        )}
      </StyledDialog>
    </>
  );
};

export default ApptPatientSearch;
