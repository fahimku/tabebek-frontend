import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { BranchPaymentModes } from '../config/BillsPaymentApi';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useLocation } from 'react-router-dom';
import { handleSOPaymentStatus } from '../config/BillsPaymentSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const ModeOfPaymentComp = ({ control, index, setValue, handleDelete }) => {
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const [paymentModeList, setPaymentModeList] = useState([]);

  const handleModeOpen = () => {
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(singleSOPaymentObj?.business_unit_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList(data?.data);
          }
        });
    }
  };

  return (
    <>
      <Grid item xs={12} md={6}>
        <MuiAutoComplete
          name="payment_mode_id"
          label={t('Mode of Payment')}
          // disabled={viewOnly}
          list={paymentModeList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option.mode || ''}
          changehandler={(newValue) => {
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
          }}
          onOpen={() => handleModeOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={5}>
        <MuiTextField
          name="payment_transaction_id"
          label={t('Transaction ID')}
          // disabled={viewOnly}
          changehandler={() => {
            dispatch(handleSOPaymentStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={1}>
        <IconButton onClick={() => handleDelete(index)}>
          <DeleteIcon />
        </IconButton>
      </Grid>
    </>
  );
};

const PaymentMode = ({ control, setValue }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  // console.log(singleSOPaymentObj);

  const jsonObj = {
    mode_of_payment: '',
    trans_id: '',
  };

  const [modeJson, setModeJson] = useState([jsonObj]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
  }, []);

  const handleAddMore = () => {
    setModeJson([...modeJson, jsonObj]);
  };

  const handleDelete = (index) => {
    const filterArr = modeJson?.filter((_, ii) => ii !== index);
    setModeJson(filterArr);
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Mode of Payment')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      {modeJson?.map((item, index) => {
        return (
          <ModeOfPaymentComp
            item={item}
            index={index}
            control={control}
            setValue={setValue}
            handleDelete={handleDelete}
          />
        );
      })}
      <Grid item xs={12}>
        <MuiSubmitBtn
          variant="text"
          width="5rem"
          height="2rem"
          marginLeft="0"
          text="add"
          startIcon={<AddIcon />}
          onClick={() => handleAddMore()}
        />
      </Grid>
    </Grid>
  );
};

export default PaymentMode;
