import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CancelAppointment } from '../../config/PatientAptApi';
import { handleOpenAptModel, handleSingleAptModelData } from '../../config/PatientAptSlice';

const CancelApptModal = ({ open, close, fetchList }) => {
  const dispatch = useDispatch();
  const { singleAptModelData } = useSelector((state) => state.PatientAptSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_reason: '',
      delete_comments: '',
    },
  });

  const [isComment, setIsComment] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      appointment_id: singleAptModelData?.id,
      reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
    };
    if (singleAptModelData?.id) {
      dispatch(CancelAppointment(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');
            dispatch(handleOpenAptModel(false));
            dispatch(handleSingleAptModelData(null));
            fetchList();
            close();
          }
        });
    }
  };

  return (
    <MuiDialog close={close} open={open} title={t('cancel_reason')} size="xs">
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
            isRequired={isComment}
            rows={3}
            control={control}
            rules={{
              required: isComment,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" text="save" />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default CancelApptModal;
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
