import React, { useState } from 'react';
import { Grid, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DraftInvoiceDelete } from 'src/features/billing/config/BillingApi';
import DeleteIcon from '@mui/icons-material/Delete';
import { DeleteTaxInvoice } from 'src/features/sales/pages/sales-invoice/config/SalesInvoiceApi';

const DraftDeleteReasonModal = ({ billType, serviceid, fetchList, row }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  const [show, setShow] = useState(false);

  const handleDeleteWithReason = (data) => {
    if (row?.section === 'Tax Invoice') {
      const body = {
        id: serviceid,
        obj: {
          business_unit_id: row?.business_unit_id,
          delete_reason: data?.delete_reason?.title,
          comment: data?.delete_comments,
          invoice_type: row?.invoice_type,
        },
      };
      dispatch(DeleteTaxInvoice(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList(0, 10);
            setValue('delete_reason', { title: '' });
            setValue('delete_comments', '');
            setShow(false);
          }
        });
    } else {
      const body = {
        delete_reason: data?.delete_reason?.title,
        comment: data?.delete_comments,
        invoice_id: serviceid,
        bill_type: billType,
      };
      dispatch(DraftInvoiceDelete(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            fetchList(0, 10);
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
          <DeleteIcon />
        </ListItemIcon>
        <ListItemText>{t('delete')}</ListItemText>
      </MenuItem>
      <MuiDialog close={() => setShow(false)} open={show} title={t('delete_reason')} size="xs">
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
              rows={3}
              isRequired={isComment}
              control={control}
              rules={{
                required: isComment,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text={t('delete')} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default DraftDeleteReasonModal;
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
