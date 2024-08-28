import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate } from 'react-router-dom';
import CashInvLinkedTransactionsModal from './CashInvLinkedTransactionsModal';
import { CancelInvoice } from '../config/CashInvoiceApi';
import { handleInvLinkedTranc } from '../config/CashInvoiceSlice';

const CashInvoiceCancelModal = ({ selectedId, billType }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, setValue } = useForm();

  const [show, setShow] = useState(false);
  const [isTransc, setTransc] = useState(false);

  const handleCancelWithComment = (data) => {
    const body = {
      id: selectedId || '',
      obj: {
        bill_type: billType,
        comment: data?.comment,
      },
    };
    dispatch(CancelInvoice(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleInvLinkedTranc({
              check: 'reset',
            })
          );
          navigate('/billings/2');
          setValue('comment', '');
          setShow(false);
        } else {
          dispatch(
            handleInvLinkedTranc({
              check: 'linkTrancObj',
              newObj: data,
            })
          );
          setTransc(true);
        }
      });
  };

  return (
    <>
      <MenuItem onClick={() => setShow(true)}>Cancel</MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Cancel Invoice')} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleCancelWithComment(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              label={t('Comment')}
              name="comment"
              multiline={true}
              rows={3}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text="Cancel" />
          </Grid>
        </Grid>
      </MuiDialog>
      {isTransc && <CashInvLinkedTransactionsModal open={isTransc} close={() => setTransc(false)} />}
    </>
  );
};

export default CashInvoiceCancelModal;
