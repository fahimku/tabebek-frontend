import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CancelServiceOrder } from '../config/ServiceOrderApi';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ServiceOrderCancelModal = ({ selectedId, billType }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { handleSubmit, control, setValue } = useForm();

  const [show, setShow] = useState(false);

  const handleCancelWithComment = (data) => {
    const body = {
      id: selectedId,
      obj: {
        bill_type: billType,
        comment: data?.comment,
        business_unit_id: userData?.default_login_business_unit_id,
      },
    };
    dispatch(CancelServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('comment', '');
          setShow(false);
          navigate('/billings/0');
        }
      });
  };

  return (
    <>
      <MenuItem onClick={() => setShow(true)}>Cancel</MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Cancel Service Order')} size="xs">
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
    </>
  );
};

export default ServiceOrderCancelModal;
