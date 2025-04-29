import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Grid } from '@mui/material';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { journalDelete } from '../config/JournalApi';
import { useSelector } from 'react-redux';

const DeleteModal = ({ show, row, setShow, fetchList }) => {
  const { handleSubmit, control, setValue } = useForm();
  const { journalListFilters } = useSelector((state) => state.JournalSlice);

  const [isComment, setIsComment] = useState(false);
  const dispatch = useDispatch();

  const handleDeleteWithReason = (data) => {
    const body = {
      id: row?.id,
      obj: {
        delete_reason: data?.delete_reason?.title,
        comment: data?.delete_comments,
      },
    };
    dispatch(journalDelete(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          fetchList(journalListFilters);
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
        }
      });
  };

  const deleteReason = [
    {
      id: 64,
      title: 'Duplicate',
    },
    {
      id: 71,
      title: 'Others',
    },
  ];

  return (
    <>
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
              label="Delete Reason"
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
            <MuiSubmitBtn width="6rem" variant="contained" text="Delete" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};
export default DeleteModal;
