import { Grid } from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTextField from 'src/components/form/MuiTextField';
import { CloseOrHoldServiceOrder } from '../../../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate } from 'react-router-dom';

const CreditSOStatusCommentModal = ({ open, close, type }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleCreditSOObj } = useSelector((state) => state.CreditServiceOrderSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_comments: '',
    },
  });

  const handleSave = (data) => {
    const body = {
      id: singleCreditSOObj?.id,
      obj: {
        status: type,
        bill_type: 'Cash',
        comment: data?.delete_comments,
      },
    };
    dispatch(CloseOrHoldServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate(`/billing/view-service-order/${singleCreditSOObj?.id}`, {
            state: {
              isView: true,
              id: singleCreditSOObj?.id,
              status: type,
              fromStatus: true,
            },
          });
          close();
        }
      });
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={t(`${type} Reason`)} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleSave(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              label={t('Reason')}
              name="delete_comments"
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
            <MuiSubmitBtn text="save" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default CreditSOStatusCommentModal;
