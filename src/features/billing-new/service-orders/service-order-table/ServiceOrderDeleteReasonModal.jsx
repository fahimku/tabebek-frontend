import React, { useState } from 'react';
import { Grid, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DeleteServiceOrder } from '../config/ServiceOrderApi';
import { handleSOList } from '../config/ServiceOrderSlice';
import { handleApptBulk } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';

const ServiceOrderDeleteReasonModal = ({ selectedId, setAnchorEl, open, close, isAppt = false }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      id: selectedId,
      service_order_id: selectedId,
      type: 'Service Order',
      delete_reason: data?.delete_reason?.title,
      delete_comment: data?.delete_comment,
    };
    dispatch(DeleteServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          if (isAppt) {
            dispatch(handleApptBulk(selectedId));
          } else {
            dispatch(handleSOList(selectedId));
          }
          setValue('delete_reason', { title: '' });
          setValue('delete_comment', '');
          setAnchorEl(null);
          close(false);
        }
      });
  };

  return (
    <>
      {/* <MenuItem onClick={() => handleOpen()}>
        <ListItemIcon>
          <DeleteIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText>Delete</ListItemText>
      </MenuItem> */}
      <MuiDialog close={() => close(false)} open={open} title={t('Delete Reason')} size="xs">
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
              label="Reason"
              name="delete_reason"
              placeholder="Select reason"
              isRequired={true}
              list={deleteReason}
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
              name="delete_comment"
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
            <MuiSubmitBtn variant="contained" text="Delete" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ServiceOrderDeleteReasonModal;
const deleteReason = [
  {
    id: 64,
    title: 'Wrong Information',
  },
  {
    id: 65,
    title: 'Request By Patient',
  },
  {
    id: 66,
    title: 'Reschedule again',
  },
  {
    id: 67,
    title: 'Others',
  },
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
  // {
  //   id: 71,
  //   title: 'Others',
  // },
];
