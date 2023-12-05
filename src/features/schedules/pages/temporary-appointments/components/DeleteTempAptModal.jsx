import React, { useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { WebAptRequestsDelete } from '../config/TemporaryAptApi';
import { handleOnlineRequestList } from '../config/TemporaryAptSlice';

const DeleteTempAptModal = ({ close, id }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      delete_reason: null,
      delete_comments: '',
    },
  });

  const [isComment, setIsComment] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDeleteWithReason = (data) => {
    const body = {
      id,
      obj: {
        delete_reason: {
          reason: data?.delete_reason?.title,
          comment: data?.delete_comments,
        },
      },
    };
    setLoading(true);
    dispatch(WebAptRequestsDelete(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleOnlineRequestList({
              id,
            })
          );

          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setLoading(false);
          setShow(false);
        }
      });
  };

  return (
    <>
      <MenuItem
        onClick={() => {
          setShow(true);
          close();
        }}
      >
        Delete
      </MenuItem>
      <MuiSideModal
        open={show}
        close={() => {
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
        }}
        width="25"
        height="40"
        top="70"
        title="Delete Temporary Appointment"
      >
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
              label="Cancellation Reason"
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
            <MuiSubmitBtn text={loading ? 'loading...' : 'save'} />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default DeleteTempAptModal;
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
