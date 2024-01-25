import { Grid, IconButton } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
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

  const [mode, setMode] = useState('');

  const handleUpdate = (name, newValue) => {
    if (newValue) {
      dispatch(
        handleSplitPaymentMode({
          check: 'update',
          name,
          index,
          newValue,
        })
      );
    }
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
          label={t('Mode of Payment')}
          list={paymentModeList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.mode || ''}
          inputValue={mode}
          onInputChange={(value) => setMode(value)}
          value={item?.mode_of_payment}
          changehandler={(newValue) => handleUpdate('mode_of_payment', newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          label={t('Amount')}
          type="number"
          inputValue={item?.amount}
          changehandler={(newValue) => handleUpdate('amount', newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          label={t('Transaction ID')}
          inputValue={item?.trans_id}
          changehandler={(newValue) => handleUpdate('trans_id', newValue)}
        />
      </Grid>
      <Grid
        item
        xs={12}
        md={1}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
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
  const { splitPaymentJson, branchPaymentModesList } = useSelector((state) => state?.BillsPaymentSlice);

  useEffect(() => {
    if (splitPaymentJson?.length <= 0) {
      dispatch(
        handleSplitPaymentMode({
          check: 'add',
        })
      );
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
                paymentModeList={branchPaymentModesList?.slice(0, branchPaymentModesList?.length - 1)}
              />
            );
          })}
          {splitPaymentJson?.length < branchPaymentModesList?.length - 1 && (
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
