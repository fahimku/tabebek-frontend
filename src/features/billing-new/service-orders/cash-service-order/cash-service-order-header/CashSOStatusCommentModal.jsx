import { Grid } from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTextField from 'src/components/form/MuiTextField';
import { CloseOrHoldServiceOrder } from '../../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate } from 'react-router-dom';

const CashSOStatusCommentModal = ({ open, close, type }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_comments: '',
    },
  });

  const handleSave = (data) => {
    const body = {
      id: singleServiceOrderObj?.id,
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
          navigate(`/billing/view-service-order/${singleServiceOrderObj?.id}`, {
            state: {
              isView: true,
              id: singleServiceOrderObj?.id,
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

export default CashSOStatusCommentModal;
