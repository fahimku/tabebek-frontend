import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { useSelector, useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { IconButton, MenuItem, Typography, Grid } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import { MoreIcon } from 'src/services/shared/sharedStyle';
import StatusChip from './StatusChip';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DropDown from 'src/components/ui/DropDown';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { journalDelete } from '../config/JournalApi';
const DeleteModal = ({ show, row, setShow, setOpenDelete, openDelete, setItem, fetchList }) => {
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  const dispatch = useDispatch();

  const handleDeleteWithReason = (data) => {
    const body = {
      delete_reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
      journal_entry_id: [row?.id],
    };
    dispatch(journalDelete(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          fetchList();
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
          toast.success(data.message);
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
              label="Delete reason"
              name="delete_reason"
              placeholder="select reason"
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
                required: false,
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
export default DeleteModal;
