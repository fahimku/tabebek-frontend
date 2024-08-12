import { CircularProgress, Grid, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleSOPatient, handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { debounceFunc } from 'src/constants/helper';
import { ServiceOrderCustomers, ServiceOrderPatients } from '../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import PatientFileCheckModal from 'src/features/schedules/pages/appointments/components/utils/blocks/PatientFileCheckModal';
import { fPatientName } from 'src/utils/formatPatientName';
import { useLocation, useParams } from 'react-router-dom';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import { handleInsSOSelectedItems } from '../insurance-service-order/config/ServiceOrderInsuranceSlice';
import { handleCreditSOSelectedItems } from '../credit-service-order/config/CreditServiceOrderSlice';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import {
  handleCashMultiStaffServices,
  handleSOSelectedItems,
} from '../cash-service-order/config/CashServiceOrderSlice';
import MuiModal from 'src/components/ui/MuiModal';

const SOPatientDetail = ({ setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const patientRef = useRef('');
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient, serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);
  const { cashMultiStaffList, selectedItemsList, footerTotalObj } = useSelector((state) => state.CashServiceOrderSlice);
  // console.log({ cashMultiStaffList });

  const [loading, setLoading] = useState(false);
  const [show2, setShow2] = useState(false);
  const [emptyPatientId, setEmptyPatientId] = useState('');
  const [pSearch, setPSearch] = useState('');
  const [billTypeSearch, setBillTypeSearch] = useState('');
  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleServiceOrderStatus(true));
      soMultipleChange(actionId);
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
    dispatch(ServiceOrderCustomers());
  };

  const pIns = (pID) => {
    dispatch(SinglePatientInsurance(pID));
  };

  const pCredit = (pID) => {
    dispatch(PatientCredit(pID));
  };

  const handlePatient = (newValue) => {
    if (!newValue) {
      patientRef.current = '';
      dispatch(
        handleSOPatient({
          check: 'CHANGE_VALUE',
          name: 'patient_id',
          value: null,
        })
      );
    } else if (!newValue?.iqama_id_no && !newValue?.country_id && !newValue?.phone) {
      setEmptyPatientId(newValue?.id);
      setShow2(true);
    } else {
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
      }
      if (newValue?.bill_type === 'Insurance') {
        pIns(newValue?.id);
      }
      if (newValue?.bill_type === 'Credit') {
        pCredit(newValue?.id);
      }
    }
    // cash
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );
    // insurance
    dispatch(
      handleInsSOSelectedItems({
        check: 'empty',
      })
    );
    // credit
    dispatch(
      handleCreditSOSelectedItems({
        check: 'empty',
      })
    );
    setValue('comment', '');
  };

  const handleBillType = (newValue) => {
    const newObj = {
      ...soPatient?.patient_id,
      bill_type: newValue,
    };
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'patient_id',
        value: newObj || null,
      })
    );

    if (newValue === 'Cash') {
      pCash();
    }
    if (newValue === 'Insurance') {
      pIns(soPatient?.patient_id?.id);
    }
    if (soPatient?.patient_id === 'Credit') {
      pCredit(soPatient?.patient_id?.id);
    }
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleInsSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleCreditSOSelectedItems({
        check: 'empty',
      })
    );
  };

  const handleSOGroup = (newValue) => {
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'is_group',
        value: newValue,
      })
    );
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'is_multiple',
        value: false,
      })
    );
    // cash
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );
    // insurance
    // dispatch(
    //   handleInsSOSelectedItems({
    //     check: 'empty',
    //   })
    // );
    // credit
    // dispatch(
    //   handleCreditSOSelectedItems({
    //     check: 'empty',
    //   })
    // );
  };

  const soMultipleChange = (newValue) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'is_multiple',
        value: newValue,
      })
    );
    dispatch(
      handleSOPatient({
        check: 'CHANGE_VALUE',
        name: 'is_group',
        value: false,
      })
    );
    // cash
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );
    // insurance
    // dispatch(
    //   handleInsSOSelectedItems({
    //     check: 'empty',
    //   })
    // );
    // credit
    // dispatch(
    //   handleCreditSOSelectedItems({
    //     check: 'empty',
    //   })
    // );
  };

  const handleSOMultiple = (newValue) => {
    if (cashMultiStaffList[0]?.staff_id) {
      setOpenDelete(true);
      setActionId(newValue);
    } else if (selectedItemsList?.length > 0) {
      setOpenDelete(true);
      setActionId(newValue);
    } else {
      soMultipleChange(newValue);
    }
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
            value={soPatient?.patient_id}
            changehandler={(newValue) => handlePatient(newValue)}
            handleKeyDown={(e) => handlePatientSearch(e)}
            endIcon={loading && <CircularProgress color="inherit" size={20} />}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="bill_type"
            label={t('Bill Type')}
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
          <MuiTextField label={t('Gender')} disabled={true} inputValue={soPatient?.patient_id?.gender || ''} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('Iqama/ID')} disabled={true} inputValue={soPatient?.patient_id?.iqama_id_no || ''} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('Advance Amount')}
            disabled={true}
            inputValue={soPatient?.patient_id?.advance_amount || 0}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField label={t('Due Amount')} disabled={true} inputValue={soPatient?.patient_id?.due_amount || 0} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            label={t('Country')}
            disabled={true}
            inputValue={soPatient?.patient_id?.country_information?.name || soPatient?.patient_id?.name || ''}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox
            name="is_group"
            label={t('Is Group ?')}
            disabled={!soPatient?.patient_id?.id || viewOnly || true}
            value={soPatient?.is_group}
            changehandler={(newValue) => handleSOGroup(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox
            name="is_multiple"
            disabled={!soPatient?.patient_id?.id || viewOnly}
            label={t('Is Multiple ?')}
            value={soPatient?.is_multiple}
            changehandler={(newValue) => handleSOMultiple(newValue)}
          />
        </Grid>
      </Grid>
      <PatientFileCheckModal open={show2} close={() => setShow2(false)} emptyPatientId={emptyPatientId} />
      <MuiModal text2="Confirm" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          By changing type will be removed below data.
        </Typography>
      </MuiModal>
    </>
  );
};

export default SOPatientDetail;

const billTypeList = ['Cash', 'Credit', 'Insurance'];
