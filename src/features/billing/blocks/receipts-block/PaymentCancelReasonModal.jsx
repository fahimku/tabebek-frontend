import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ServiceOrderPaymentCancel } from 'src/features/billing-new/payments/config/BillsPaymentApi';

const PaymentCancelReasonModal = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [show, setShow] = useState(false);

  const handleCancel = (data) => {
    const body = {
      id: row?.id,
      obj: {
        comment: data?.cancel_comments,
      },
    };
    if (row?.section === 'Service Order') {
      dispatch(ServiceOrderPaymentCancel(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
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

export default PaymentCancelReasonModal;
