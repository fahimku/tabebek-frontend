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
import SplitPaymentModal from './SplitPaymentModal';

const PaymentMode = ({ buObj, watch, control, setValue }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { branchPaymentModesList, splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  // console.log(singleSOPaymentObj);

  const [paymentModeList, setPaymentModeList] = useState(branchPaymentModesList);
  const [showSplitModal, setShowSplitModal] = useState(false);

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

  const handleOpen = () => {
    dispatch(BranchPaymentModes(buObj?.id));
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
          <MuiAutoComplete
            name="payment_mode_id"
            label={t('Mode of Payment')}
            disabled={viewOnly}
            list={branchPaymentModesList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.mode || ''}
            changehandler={(newValue) => handleModeOfPaymentChange(newValue)}
            onOpen={() => handleOpen()}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          {watch('payment_mode_id')?.type !== 'Split' && (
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
          )}
        </Grid>
      </Grid>

      {showSplitModal && <SplitPaymentModal open={showSplitModal} close={() => setShowSplitModal(false)} />}
    </>
  );
};

export default PaymentMode;
