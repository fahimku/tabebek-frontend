import { Grid, IconButton, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiAutoComplete from '../../../../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../../../../components/form/MuiDatePicker';
import MuiPagination from '../../../../../../components/form/MuiPagination';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import MuiModal from '../../../../../../components/ui/MuiModal';
import MuiTable from '../../../../../../components/ui/MuiTable';
import NoData from '../../../../../../components/ui/NoData';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from '../../../../../../components/ui/DropDown';

const SaveInvoice = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { allusersList } = useSelector((state) => state.UsersSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        marginTop
        noValidate  
        // onSubmit={handleSubmit(handleProfileSave)}
        // onReset={() => handleReset()}
      >
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('search_by_doctor')}
            name="search_by_doctor"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('bill_type')}
            name="bill_type"
            list={[]}
            getOptionLabel={(option) => option.code || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <Controller
            control={control}
            name="end_date"
            render={({ field, fieldState: { error } }) => (
              <MuiDatePicker
                label={t('end_date')}
                // maxDate={watch("account_closure_date")}
                value={field.value}
                inputFormat="dd-MM-yyyy"
                handleChange={(newValue) => {
                  field.onChange(newValue);
                }}
              />
            )}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('invoice_number')}
            name="invoice_number"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('start_time')}
            name="start_time"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          {allusersList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={invoiceTitles}>
                {allusersList?.data?.map((item) => (
                  <TableRow hover key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.other_name}</TableCell>
                    <TableCell>{item?.email}</TableCell>
                    <TableCell>{item?.phone}</TableCell>
                    <TableCell>{item?.role}</TableCell>
                    <TableCell>{item?.user_type}</TableCell>
                    <TableCell>{item?.last_login}</TableCell>
                    <TableCell>{item?.factor_authentication}</TableCell>
                    <TableCell>{item?.status}</TableCell>
                    <TableCell>
                      <IconButton
                        onClick={(event) => {
                          setSelectedItem(item);
                          setMenu1(event.currentTarget);
                        }}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('users_per_page')}
                count={allusersList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('roles')} />
          )}
          <MuiModal size="xs" isdelete={setIsConfirm} open={openDelete} close={() => setOpenDelete(false)}>
            <Typography align="center" fontSize={18}>
              {t('delete_confirmation_msg')}
            </Typography>
          </MuiModal>
        </Grid>
      </Grid>
      <DropDown ddlist={[]} ddWidth="5rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem>view</MenuItem>
        <MenuItem>receipt payment</MenuItem>
      </DropDown>
    </>
  );
};

export default SaveInvoice;

const invoiceTitles = ['invoice_no', 'date', 'patient_name', 'patient_mrn', 'doctor_name', 'invoice_type', 'action'];
