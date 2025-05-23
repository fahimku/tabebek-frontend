import { CircularProgress, Grid, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleSOPatient, handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc, isExpiryOrNotActive } from 'src/constants/helper';
import { ServiceOrderPatients } from '../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import { fPatientName } from 'src/utils/formatPatientName';
import { useLocation, useParams } from 'react-router-dom';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import { handleInsSOItemsWithDocs } from '../insurance-service-order/config/ServiceOrderInsuranceSlice';
import { handleCreditSOSelectedItems } from '../credit-service-order/config/CreditServiceOrderSlice';
import { handleCashMultiStaffServices } from '../cash-service-order/config/CashServiceOrderSlice';
import MuiModal from 'src/components/ui/MuiModal';
import { toast } from 'react-toastify';
import moment from 'moment';
import Label from 'src/components/Label';
import { fNumber } from 'src/utils/formatNumber';
import PatientReferralExpiryModal from './PatientReferralExpiryModal';
import ApptInValidPatientModal from 'src/features/schedules/add-update-appt/appt-details/ApptInValidPatientModal';
import { pGenSettingFunc } from '../../../schedules/add-update-appt/appt-details/ApptInValidPatientModal';

const SOPatientDetail = ({ setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient, serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);
  const { cashMultiStaffList } = useSelector((state) => state.CashServiceOrderSlice);
  const { insSelectedItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);

  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');
  const [pSearch, setPSearch] = useState('');
  const [billTypeSearch, setBillTypeSearch] = useState('');
  const [soTypeSearch, setSOTypeSearch] = useState('');
  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [showExpInactiveModal, setShowExpInactiveModal] = useState(false);

  const referralInformation =
    soPatient?.patient_id?.bill_type === 'Cash' ? soPatient?.patient_id?.referred_by_information : null;
  const expiryOrInActive = referralInformation?.id && isExpiryOrNotActive(referralInformation);

  useEffect(() => {
    if (expiryOrInActive) {
      setShowExpInactiveModal(expiryOrInActive);
    }
  }, [expiryOrInActive]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleServiceOrderStatus(true));
      changeTypeValue(actionId);
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);
    }
  }, [isConfirm]);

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

  const pIns = (pID, newValue) => {
    dispatch(SinglePatientInsurance(pID))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const currentDate = moment();
          const isExpire = moment(data?.data?.expiry_date).isBefore(currentDate);
          if (!data?.data?.id) {
            toast.warn('Insurance not assigned yet.');
            dispatch(
              handleSOPatient({
                check: 'CHANGE_VALUE',
                name: 'patient_id',
                value:
                  {
                    ...newValue,
                    expired: false,
                    assign: false,
                    bill_type: 'Insurance',
                  } || null,
              })
            );
          } else if (isExpire) {
            toast.warn('Insurance Expired.');
            dispatch(
              handleSOPatient({
                check: 'CHANGE_VALUE',
                name: 'patient_id',
                value:
                  {
                    ...newValue,
                    expired: true,
                    assign: true,
                    bill_type: 'Insurance',
                  } || null,
              })
            );
          } else {
            dispatch(
              handleSOPatient({
                check: 'CHANGE_VALUE',
                name: 'patient_id',
                value:
                  {
                    ...newValue,
                    expired: false,
                    assign: true,
                    bill_type: 'Insurance',
                  } || null,
              })
            );
          }
        }
      });
  };

  const pCredit = (pID) => {
    dispatch(PatientCredit(pID));
  };

  const handlePatient = (newValue) => {
    // const checks = pGenSettingFunc(patientRequiredFieldsSett, newValue);
    // const missing = checks.filter(({ exists }) => !exists).map(({ label }) => label);
    if (!newValue) {
      patientRef.current = '';
      dispatch(
        handleSOPatient({
          check: 'CHANGE_VALUE',
          name: 'patient_id',
          value: null,
        })
      );
    }
    // else if (missing?.length > 0) {
    //   setEmptyPatientId({
    //     pId: newValue?.id,
    //     filterReqList: missing,
    //   });
    //   setShow2(true);
    // }
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOPatient({
          check: 'CHANGE_VALUE',
          name: 'patient_id',
          value: newValue || null,
        })
      );
      if (newValue?.bill_type === 'Cash') {
        pCash();
        // setShowExpInactiveModal(expiryOrInActive);
      }
      if (newValue?.bill_type === 'Insurance') {
        pIns(newValue?.id, newValue);
      }
      if (newValue?.bill_type === 'Credit') {
        pCredit(newValue?.id);
      }
    }
    // cash
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
        type: soPatient?.patient_id?.id_type,
      })
    );
    // insurance
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'EMPTY',
        type: soPatient?.patient_id?.id_type,
      })
    );
    dispatch(
      handleCreditSOSelectedItems({
        check: 'EMPTY',
      })
    );
    setValue('comment', '');
  };

  const handleBillType = (newValue) => {
    const newObj = {
      ...soPatient?.patient_id,
      bill_type: newValue,
    };

    if (newValue === 'Cash') {
      pCash();
      dispatch(
        handleSOPatient({
          check: 'CHANGE_VALUE',
          name: 'patient_id',
          value: newObj || null,
        })
      );
    }
    if (newValue === 'Credit') {
      pCredit(soPatient?.patient_id?.id);
      dispatch(
        handleSOPatient({
          check: 'CHANGE_VALUE',
          name: 'patient_id',
          value: newObj || null,
        })
      );
      setShowExpInactiveModal(false);
    }
    if (newValue === 'Insurance') {
      pIns(soPatient?.patient_id?.id, soPatient?.patient_id);
      setShowExpInactiveModal(false);
    }
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );
    dispatch(
      handleCreditSOSelectedItems({
        check: 'EMPTY',
      })
    );
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'EMPTY',
      })
    );
  };

  const changeTypeValue = (newValue) => {
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'so_type',
        value: newValue,
      })
    );

    // cash
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
        type: soPatient?.patient_id?.id_type,
      })
    );
    // insurance
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'EMPTY',
        type: soPatient?.patient_id?.id_type,
      })
    );
    dispatch(
      handleCreditSOSelectedItems({
        check: 'EMPTY',
      })
    );
  };

  const handleSOType = (newValue) => {
    if (cashMultiStaffList[0]?.staff_id) {
      setOpenDelete(true);
      setActionId(newValue);
    } else if (insSelectedItems?.length > 0) {
      setOpenDelete(true);
      setActionId(newValue);
    } else {
      changeTypeValue(newValue);
    }
  };

  const contineReferral = () => {
    setShowExpInactiveModal(false);
  };

  const cancelReferral = () => {
    setShowExpInactiveModal(false);
    patientRef.current = '';
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'patient_id',
        value: null,
      })
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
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
          <MuiAutoComplete
            name="bill_type"
            label={t('bill_type')}
            isRequired={false}
            list={billTypeList || []}
            disabled={!soPatient?.patient_id?.id || viewOnly || id}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            inputValue={billTypeSearch || ''}
            onInputChange={(newValue) => setBillTypeSearch(newValue)}
            value={soPatient?.patient_id?.bill_type}
            changehandler={(newValue) => handleBillType(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('gender')} disabled={true} inputValue={soPatient?.patient_id?.gender || ''} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('id_iqama_no')}
            disabled={true}
            inputValue={soPatient?.patient_id?.iqama_id_no || ''}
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
        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('country')}
            disabled={true}
            inputValue={soPatient?.patient_id?.country_information?.name || soPatient?.patient_id?.name || ''}
          />
        </Grid>
        {!expiryOrInActive &&
          soPatient?.patient_id?.referred_by_information &&
          soPatient?.patient_id?.bill_type === 'Cash' && (
            <Grid item xs={12} md={6}>
              <MuiTextField
                label={t('Referred By')}
                disabled={true}
                inputValue={`REF ${referralInformation?.code} - ${referralInformation?.name}`}
              />
            </Grid>
          )}
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="so_type"
            label={t('SO Type')}
            isRequired={false}
            list={soTypeList || []}
            disableClearable={true}
            disabled={!soPatient?.patient_id?.id || viewOnly}
            getOptionDisabled={(value) =>
              value === 'Group' || (value === 'Multiple' && soPatient?.patient_id?.bill_type !== 'Cash')
            }
            // disabled={!soPatient?.patient_id?.id || viewOnly || soPatient?.so_type === 'Insurance'}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            inputValue={soTypeSearch || ''}
            onInputChange={(newValue) => setSOTypeSearch(newValue)}
            value={soPatient?.so_type}
            changehandler={(newValue) => handleSOType(newValue)}
          />
        </Grid>
      </Grid>
      {/* {show2 && <ApptInValidPatientModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />} */}
      <MuiModal text2="Confirm" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('by_changing_typ_will_be_remove_below_data')}
        </Typography>
      </MuiModal>
      <PatientReferralExpiryModal open={showExpInactiveModal} onContinue={contineReferral} onCancel={cancelReferral} />
    </>
  );
};

export default SOPatientDetail;

const billTypeList = ['Cash', 'Insurance', 'Credit'];
const soTypeList = ['Single', 'Group', 'Multiple'];
