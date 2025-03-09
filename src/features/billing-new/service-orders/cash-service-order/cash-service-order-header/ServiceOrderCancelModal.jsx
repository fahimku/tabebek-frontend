import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate, useParams } from 'react-router-dom';
import SOLinkedTransactionsModal from './SOLinkedTransactionsModal';
import { handleSOLinkedTranc } from '../../config/ServiceOrderSlice';
import { CancelServiceOrder } from '../../config/ServiceOrderApi';
import { useSelector } from 'react-redux';
import { GetApprovedServiceOrderView } from '../config/CashServiceOrderApi';
import { toast } from 'react-toastify';

const ServiceOrderCancelModal = ({ selectedId, billType, setAnchorEl, changeTab, currentTab }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, setValue } = useForm();
  const { id } = useParams()
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);

  const [show, setShow] = useState(false);
  const [isTransc, setTransc] = useState(false);

  const handleCancelWithComment = (data) => {
    const body = {
      id: selectedId,
      obj: {
        bill_type: billType,
        comment: data?.comment,
      },
    };
    dispatch(CancelServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          // dispatch(
          //   handleSOLinkedTranc({
          //     check: 'reset',
          //   })
          // );
          // toast.success(data?.message);
          dispatch(GetApprovedServiceOrderView(id)).unwrap().then(({ data }) => {
            if (data?.success) {

              navigate(`/billing/view-service-order/${singleServiceOrderObj?.id}`, {
                state: {
                  fromStatus: true,
                  isView: true,
                },
              });
              setValue(currentTab)
            }
          })
          setValue('comment', '');
          setShow(false);
          setAnchorEl(null);
        } else {
          setValue('comment', '');
          setShow(false);
          setAnchorEl(null);
          changeTab(4);
          // dispatch(
          //   handleSOLinkedTranc({
          //     check: 'linkTrancObj',
          //     newObj: data,
          //   })
          // );
          // setTransc(true);
        }
      });
  };

  return (
    <>
      <MenuItem onClick={() => setShow(true)}>{t('cancel')}</MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('cancel_service_order')} size="xs">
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
              label={t('comment')}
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
            <MuiSubmitBtn variant="contained" text={t('cancel')} />
          </Grid>
        </Grid>
      </MuiDialog>
      {isTransc && <SOLinkedTransactionsModal open={isTransc} close={() => setTransc(false)} />}
    </>
  );
};

export default ServiceOrderCancelModal;
