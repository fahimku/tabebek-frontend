import React, { useState } from 'react';
import { Grid, IconButton } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DeleteIcon from '@mui/icons-material/Delete';
import { DeleteServiceOrder, GetSingleBillingAppointment } from '../../config/BillingApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const ServiceDeleteDialoag = ({ serviceid, aptid, setServiceList, fetchList }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  const [show, setShow] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      appointment_id: aptid,
      delete_reason: data?.delete_reason?.title,
      delete_comments: data?.delete_comments,
      service_id: serviceid,
    };
    dispatch(DeleteServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          //   fetchList();

          dispatch(
            GetSingleBillingAppointment({
              appointment_id: aptid,
            })
          )
            .unwrap()
            .then(({ data: { data } }) => {
              setServiceList(data);
            });
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
        }
      });
  };

  return (
    <>
      <IconButton onClick={() => setShow(true)}>
        <DeleteIcon />
      </IconButton>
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
              label="Reason"
              name="delete_reason"
              placeholder="select reason"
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
            <MuiSubmitBtn variant="contained" text="Delete" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ServiceDeleteDialoag;

const deleteReason = [
  {
    id: 64,
    title: 'Busy',
  },
  {
    id: 65,
    title: 'Can’t arrive on time',
  },
  {
    id: 66,
    title: 'Reschedule again',
  },
  {
    id: 67,
    title: 'Not satisfied with staff',
  },
  {
    id: 68,
    title: 'Not satisfied with service',
  },
  {
    id: 69,
    title: 'Not satisfied with clinic',
  },
  {
    id: 70,
    title: 'Sickness',
  },
  {
    id: 71,
    title: 'Others',
  },
];
