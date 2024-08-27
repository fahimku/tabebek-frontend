import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  //   PaymentTypePayCancel,
  CancelReceipt,
} from 'src/features/billing-new/payments/config/BillsPaymentApi';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const SOPaymentCancelModal = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleSOPaymentObj, paymentPendingInvoiceList } = useSelector((state) => state?.BillsPaymentSlice);
  const { handleSubmit, control, setValue } = useForm();

  const [show, setShow] = useState(false);

  const handleCancel = (data) => {
    if (paymentPendingInvoiceList?.length > 0) toast.warn('Please unlink all transactions.');
    else {
      const body = {
        id: singleSOPaymentObj?.id,
        obj: {
          comment: data?.cancel_comments,
        },
      };
      dispatch(CancelReceipt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate(`/billing/receipts`);
            setValue('cancel_comments', '');
            setShow(false);
          }
        });
    }
  };

  return (
    <>
      <MenuItem onClick={() => setShow(true)}>Cancel</MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Cancel Reason')} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleCancel(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              label={t('Comment')}
              name="cancel_comments"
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
            <MuiSubmitBtn variant="contained" text="Submit" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default SOPaymentCancelModal;
