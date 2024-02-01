import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../../../../../components/form/MuiDialog';
import MuiAutoComplete from '../../../../../../../components/form/MuiAutoComplete';
import MuiTextField from '../../../../../../../components/form/MuiTextField';
import MuiSubmitBtn from '../../../../../../../components/form/MuiSubmitBtn';
import { CancelAppointment } from '../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleAptData,
  handleAptList,
  handleBillPackageService,
  openCreateAppointment,
} from '../../../config/AppointmentSlice';

const CancelApptModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { singleAppointment } = useSelector((state) => state.AppointmentSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_reason: '',
      delete_comments: '',
    },
  });

  const [isComment, setIsComment] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      appointment_id: singleAppointment?.id,
      reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
    };
    if (singleAppointment?.id) {
      dispatch(CancelAppointment(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAptList({
                type: 'aptDelete',
                newAptObj: singleAppointment,
                prevStartTime: singleAppointment?.start_time?.start_time,
              })
            );
            dispatch(
              handleAptData({
                check: '1',
              })
            );

            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');

            dispatch(
              handleBillPackageService({
                check: 'empty',
              })
            );
            dispatch(
              handleAppointmentData({
                check: 'reset',
              })
            );

            // if (state?.isApptFromPatient || state?.isApptFromPatientEdit) {
            //   navigate('/appointment', {
            //     state: {
            //       isApptFromPatient: false,
            //       isApptFromPatientEdit: false,
            //       iqama_id_no: null,
            //     },
            //   });
            // }

            dispatch(openCreateAppointment(false));
            close();
          }
        });
    }
  };

  return (
    <MuiDialog close={close} open={open} title={t('Cancel reason')} size="xs">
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
            // disableClearable={true}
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
