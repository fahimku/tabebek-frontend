import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../../../../../components/form/MuiDialog';
import MuiAutoComplete from '../../../../../../../components/form/MuiAutoComplete';
import MuiTextField from '../../../../../../../components/form/MuiTextField';
import MuiSubmitBtn from '../../../../../../../components/form/MuiSubmitBtn';
import { AptInfo, DeleteAppointment } from '../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleAptData,
  handleAptList,
  handleBillPackageService,
  openCreateAppointment,
} from '../../../config/AppointmentSlice';
import { getDateFormate, getToday } from 'src/constants/helper';

const AppointmentDeleteModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { aptFilters, singleAppointment, appointmentData } = useSelector((state) => state.AppointmentSlice);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_reason: '',
      delete_comments: '',
    },
  });

  const [isComment, setIsComment] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      id: singleAppointment?.id,
      obj: {
        delete_reason: data?.delete_reason?.title,
        delete_comments: data?.delete_comments,
      },
    };
    if (singleAppointment?.id) {
      dispatch(DeleteAppointment(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              AptInfo({
                date: getDateFormate(aptFilters?.date) || getDateFormate(getToday()),
                day_count: '',
                speciality_id: aptFilters?.speciality_id,
                sub_speciality_id: aptFilters?.sub_speciality_id,
                staff_id: aptFilters?.staff_id,
              })
            );
            dispatch(
              handleAptData({
                check: '1',
              })
            );

            // dispatch(handleAptList({ type: 'aptDelete', newList: singleAppointment }));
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
    <MuiDialog close={close} open={open} title={t('Delete reason')} size="xs">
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

export default AppointmentDeleteModal;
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

// const body2 = {
//   appointment_id: aptid,
//   start_point: 0,
//   limit: 10,
// };
// dispatch(GetSingleBillingAppointment(body2));
