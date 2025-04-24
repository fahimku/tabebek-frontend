import React, { useState } from 'react';
import { Grid, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DeleteReceipt } from 'src/features/billing/config/BillingApi';
import { DeletePayReceipt, ServiceOrderPaymentDelete } from 'src/features/billing-new/payments/config/BillsPaymentApi';
import DeleteIcon from '@mui/icons-material/Delete';

const ReceiptDeleteReasonModal = ({ isAdvance, row, fetchList }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  const [show, setShow] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      id: row?.id,
      obj: {
        delete_reason: data?.delete_reason?.title,
        comment: data?.delete_comments,
        create_advance_receipt: isAdvance,
      },
    };
    if (row?.section === 'Service Order') {
      dispatch(ServiceOrderPaymentDelete(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');
            setShow(false);
          }
        });
    } else if (row?.section === 'Pay') {
      dispatch(DeletePayReceipt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');
            setShow(false);
          }
        });
    } else {
      dispatch(DeleteReceipt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList();
            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');
            setShow(false);
          }
        });
    }
  };

  return (
    <>
      <MenuItem onClick={() => setShow(true)}>
        <ListItemIcon>
          <DeleteIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText>Delete</ListItemText>
      </MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Delete Reason')} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleDeleteWithReason(data))}
        >
          <Grid item xs={12}>
            <MuiAutoComplete
              label="Delete reason"
              name="delete_reason"
              placeholder="Select reason"
              list={deleteReason}
              isRequired={true}
              getOptionLabel={(option) => option?.title || ''}
              changehandler={(newValue) => {
                if (newValue?.title === 'Others') {
                  setIsComment(true);
                } else {
                  setIsComment(false);
                }
              }}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t('Comment')}
              name="delete_comments"
              multiline={true}
              rows={3}
              isRequired={isComment}
              control={control}
              rules={{
                required: isComment,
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

export default ReceiptDeleteReasonModal;
const deleteReason = [
  {
    id: 64,
    title: 'Duplicate',
  },
  // {
  //   id: 65,
  //   title: 'Can’t arrive on time',
  // },
  // {
  //   id: 66,
  //   title: 'Reschedule again',
  // },
  // {
  //   id: 67,
  //   title: 'Not satisfied with staff',
  // },
  // {
  //   id: 68,
  //   title: 'Not satisfied with service',
  // },
  // {
  //   id: 69,
  //   title: 'Not satisfied with clinic',
  // },
  // {
  //   id: 70,
  //   title: 'Sickness',
  // },
  {
    id: 71,
    title: 'Others',
  },
];
