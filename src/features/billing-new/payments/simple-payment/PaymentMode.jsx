import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { BranchPaymentModes } from '../config/BillsPaymentApi';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useLocation } from 'react-router-dom';
import { handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import InvioceSplitPaymentModal from 'src/features/billing/create-invoice/InvioceSplitPaymentModal';
import SplitPaymentModal from './SplitPaymentModal';

const PaymentMode = ({ buObj, control, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  // console.log(singleSOPaymentObj);

  const [paymentModeList, setPaymentModeList] = useState([]);
  const [showSplitModal, setShowSplitModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState();

  const handleModeOpen = () => {
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(buObj?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList([
              ...data?.data,
              {
                id: 0,
                mode: 'Split',
                type: 'Split',
                business_unit_id: '',
                account_id: '',
                account_code: '',
                english_name: '',
              },
            ]);
          }
        });
    }
  };

  const handleModeOfPaymentChange = (newValue) => {
    if (newValue?.mode === 'Split') {
      setShowSplitModal(true);
    }
    setValue('account_paid_to', {
      id: newValue?.id,
      account_type_id: '',
      account_code: newValue?.account_code,
      english_name: newValue?.english_name,
      arabic_name: '',
      enable_status: false,
      account_category_information: null,
    });
    dispatch(handleSOPaymentStatus(true));
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Mode of Payment')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          {/* <MuiSelect
          label=""
          disabled={receiptAmt <= 0}
          value={paymentMethod}
          changeHandler={(newValue) => setPaymentMethod(newValue)}
        >
          <MenuItem value="">Choose</MenuItem>
          {paymentMethodsList?.map((item) => (
            <MenuItem
              value={item}
              onClick={(e) => {
                if (e.target.innerText === 'Split Payment') setShowSplitModal(true);
              }}
            >
              {item}
            </MenuItem>
          ))}
        </MuiSelect> */}

          <MuiAutoComplete
            name="payment_mode_id"
            label={t('Mode of Payment')}
            disabled={viewOnly}
            list={paymentModeList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.mode || ''}
            changehandler={(newValue) => handleModeOfPaymentChange(newValue)}
            onOpen={() => handleModeOpen()}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="payment_transaction_id"
            label={t('Transaction ID')}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleSOPaymentStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>

      {showSplitModal && <SplitPaymentModal open={showSplitModal} close={() => setShowSplitModal(false)} />}

      {/* {showSplitModal && (
        <InvioceSplitPaymentModal
          splitValue=""
          setSplitValue=""
          rValue={0}
          changMethod={setPaymentMethod}
          open={showSplitModal}
          close={() => setShowSplitModal(false)}
        />
      )} */}
    </>
  );
};

export default PaymentMode;
