import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate, useParams } from 'react-router-dom';
import CashInvLinkedTransactionsModal from './CashInvLinkedTransactionsModal';
import { CancelInvoice } from '../config/CashInvoiceApi';
import { handleInvLinkedTranc } from '../config/CashInvoiceSlice';
import { toast } from 'react-toastify';

const CashInvoiceCancelModal = ({ selectedId, billType, setMenu, changeTab }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, setValue } = useForm();

  const [show, setShow] = useState(false);
  const [isTransc, setTransc] = useState(false);

  const handleCancelWithComment = (data) => {
    const body = {
      id: selectedId || '',
      obj: {
        comment: data?.comment,
      },
    };
    dispatch(CancelInvoice(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // dispatch(
          //   handleInvLinkedTranc({
          //     check: 'reset',
          //   })
          // );
          navigate(`/billing/invoices/view-invoice/${id}`, {
            state: {
              id,
              isView: true,
            },
          });
          setValue('comment', '');
          setShow(false);
          setMenu(null);
        } else {
          // dispatch(
          //   handleInvLinkedTranc({
          //     check: 'linkTrancObj',
          //     newObj: data,
          //   })
          // );
          // setTransc(true);
          changeTab(4);
          setShow(false);
          setMenu(null);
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
