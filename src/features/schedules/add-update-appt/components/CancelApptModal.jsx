import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { CancelAppt, GetApptStaffSp } from '../config/AddUpdateApptApi';
import { handleApptData, setApptModal } from '../config/AddUpdateApptSlice';
import { handleAptBlockList, handleAptList } from '../../appt-calendar/config/ApptCalendarSlice';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { CalendarApptsDayView } from '../../appt-calendar/config/ApptCalendarApi';
import moment from 'moment';

const CancelApptModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const { singleApptData, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
  console.log({ singleApptData });
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_reason: '',
      delete_comments: '',
      is_delete_recurring: false,
    },
  });

  const isRecurring = recurringList?.length > 0;

  const [isComment, setIsComment] = useState(false);

  const handleDeleteWithReason = (data) => {
    const recurrIds = [];
    if (isRecurring) {
      recurringList?.map((i) => {
        if (!i?.so_transaction && !i?.package_transaction) {
          recurrIds.push(i?.id);
        }
      });
    }
    const body = {
      appointment_id: singleApptData?.id,
      send_email: singleApptData?.patient_information?.send_email || false,
      reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
      recurring_appt_id: data?.is_delete_recurring ? recurrIds : '',
    };
    if (singleApptData?.id) {
      dispatch(CancelAppt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAptList({
                type: 'aptDelete',
                newAptObj: singleApptData,
              })
            );
            var docIds = apptFilterObj?.staff_id?.map((i) => i?.id);
            const pBody = {
              date: apptFilterObj?.appt_date ? moment(apptFilterObj?.appt_date).format('DD-MM-YYYY') : '',
              patient_id: apptFilterObj?.patient_id || '',
              appointment_status: apptFilterObj?.appt_status?.id === 999 ? '' : apptFilterObj?.appt_status?.id,
              practitioner_id: docIds || [],
              sub_speciality_id: '',
            };
            dispatch(CalendarApptsDayView(pBody))
              .unwrap()
              .then((data) => {
                // console.log({ data })
                if (data?.result?.data) {
                  dispatch(
                    GetApptStaffSp({
                      allow_allow_multiple_appointments: singleApptData?.staff_id?.allow_multiple_appointments,
                      date: singleApptData?.appointment_date,
                      doc_name: singleApptData?.staff_id?.name,
                      practitioner_id: singleApptData?.staff_id?.id,
                    })
                  );
                }
              });
            // dispatch(handleAptBlockList({ type: 'delete', event: singleApptData }));

            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');

            // if (state?.isApptFromPatient || state?.isApptFromPatientEdit) {
            //   navigate('/appointment', {
            //     state: {
            //       isApptFromPatient: false,
            //       isApptFromPatientEdit: false,
            //       iqama_id_no: null,
            //     },
            //   });
            // }
            dispatch(
              handleApptData({
                check: 'reset',
              })
            );
            dispatch(setApptModal(false));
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
            label={t('reason')}
            name="delete_reason"
            placeholder={t('select_reason')}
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
            label={t('comment')}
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
        {isRecurring && (
          <Grid item xs={12}>
            <MuiCheckBox
              name="is_delete_recurring"
              label={t('want_to_delete_its_all_child_appt')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        )}

        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" text={t('save')} />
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
