import { Grid, IconButton } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import { BranchPaymentModes } from '../config/BillsPaymentApi';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleSplitPaymentMode } from '../config/BillsPaymentSlice';
import { useForm } from 'react-hook-form';

const ModeOfPaymentComp = ({ item, control, index, setValue, paymentModeList }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const handleUpdate = (name, newValue) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'update',
        name,
        index,
        newValue,
      })
    );
  };

  const handleDelete = () => {
    dispatch(
      handleSplitPaymentMode({
        check: 'del',
        index,
      })
    );
  };

  return (
    <>
      <Grid item xs={12} md={5}>
        <MuiAutoComplete
          name={`payment_mode_id_${index}`}
          label={t('Mode of Payment')}
          // disabled={viewOnly}
          list={paymentModeList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option.mode || ''}
          changehandler={(newValue) => handleUpdate('mode_of_payment', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name={`amount_${index}`}
          label={t('Amount')}
          // disabled={viewOnly}
          changehandler={(newValue) => handleUpdate('amount', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name={`payment_transaction_id_${index}`}
          label={t('Transaction ID')}
          // disabled={viewOnly}
          changehandler={(newValue) => handleUpdate('trans_id', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={1}>
        <IconButton onClick={() => handleDelete()}>
          <DeleteIcon />
        </IconButton>
      </Grid>
    </>
  );
};

const SplitPaymentModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, setValue, watch } = useForm();
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buObj = logedinBusinessunitList[0];

  const [paymentModeList, setPaymentModeList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (paymentModeList?.length === 0) {
      dispatch(BranchPaymentModes(buObj?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPaymentModeList(data?.data);
          }
        });
    }
  }, []);

  const handleAddMore = () => {
    dispatch(
      handleSplitPaymentMode({
        check: 'add',
      })
    );
  };

  const handleClose = () => {
    close();
  };

  return (
    <>
      <MuiDialog open={open} close={() => handleClose()} title={`Split Payment`} size="sm">
        <Grid container marginTop spacing={2}>
          {splitPaymentJson?.map((item, index) => {
            return (
              <ModeOfPaymentComp
                key={index}
                item={item}
                index={index}
                control={control}
                setValue={setValue}
                paymentModeList={paymentModeList}
              />
            );
          })}
          {splitPaymentJson?.length < paymentModeList?.length && (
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
          )}
        </Grid>
      </MuiDialog>
    </>
  );
};

export default SplitPaymentModal;
