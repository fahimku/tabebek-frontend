import React, { useState, useEffect } from 'react';
import { Grid, Typography } from '@mui/material';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useDispatch, useSelector } from 'react-redux';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { AddPaymentTerms, DeletePaymentTerms, GetPaymentTerms, UpdatePaymentTerms } from '../config/CompanyProfileApi';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from '../../../components/ui/MuiModal';
import NoData from '../../../components/ui/NoData';
import MuiPagination from '../../../components/form/MuiPagination';
import { HeadTitle, TitleWrapper } from '../../../services/shared/sharedStyle';
import MuiTextField from '../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import { t } from 'i18next';
import MuiTable from '../../../components/ui/MuiTable';
import MuiIcon from '../../../components/ui/MuiIcon';
import PermissionsGate from '../../../routes/permissions/PermissionsGate';

const PaymentTerms = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue } = useForm();
  const { paymentTermsList } = useSelector((state) => state.CompanyProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { payment_terms } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [paymentMode, setPaymentMode] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    search_payment_term: '',
    search_day_after: '',
  };

  useEffect(() => {
    dispatch(GetPaymentTerms(body));
    reset();
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeletePaymentTerms(actionId)).then(() => {
        dispatch(GetPaymentTerms(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handlePaymentTerms = (data) => {
    if (paymentMode !== null) {
      dispatch(
        UpdatePaymentTerms({
          paymentMode,
          data,
        })
      ).then(() => handleReset());
    } else {
      dispatch(AddPaymentTerms(data)).then(() => handleReset());
    }
  };

  const handleUpdateTerms = (selectedItem) => {
    setPaymentMode(selectedItem.id);
    setValue('payment_term', selectedItem?.payment_term);
    setValue('day_after', selectedItem?.day_after);
    setValue('description', selectedItem?.description);
  };

  const handleReset = () => {
    reset();
    setPaymentMode(null);
    dispatch(GetPaymentTerms(body));
  };

  const Titles = [t('payment_terms'), t('day_after'), t('description'), t('actions')];

  return (
    <>
      <PermissionsGate access={payment_terms?.edit || payment_terms?.add}>
        <Grid
          container
          spacing={2}
          marginBottom
          component="form"
          noValidate
          onSubmit={handleSubmit(handlePaymentTerms)}
          onReset={() => handleReset()}
        >
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('payment_terms')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} lg={2}>
            <MuiTextField
              label={t('payment_terms')}
              name="payment_term"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} lg={2}>
            <MuiTextField
              label={t('days_after')}
              name="day_after"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} lg={2}>
            <MuiTextField
              label={t('discription')}
              name="description"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiSubmitBtn variant="contained" text={paymentMode !== null ? t('update') : t('save')} />
            <MuiSubmitBtn
              bgColor="#FF706F"
              variant="contained"
              type="reset"
              endIcon={<FlipCameraAndroidIcon />}
              text={t('reset')}
            />
          </Grid>
        </Grid>
      </PermissionsGate>
      <PermissionsGate access={payment_terms?.view}>
        {paymentTermsList?.total_rows !== 0 ? (
          <>
            <Grid container spacing={2} marginTop>
              <Grid item xs={12} md={10}>
                <MuiTextField placeholder={t('search in table...')} name="search" />
              </Grid>
              <Grid item xs={12}>
                <MuiTable headlist={Titles}>
                  {paymentTermsList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.payment_term}</TableCell>
                      <TableCell>{`${item.day_after}%`}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell align="center">
                        {payment_terms?.delete && (
                          <MuiIcon
                            statusImage={
                              <DeleteIcon
                                onClick={() => {
                                  setActionId(item.id);
                                  setOpenDelete(true);
                                }}
                              />
                            }
                          />
                        )}
                        {payment_terms?.edit && (
                          <MuiIcon statusImage={<BorderColorIcon onClick={() => handleUpdateTerms(item)} />} />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </MuiTable>
                <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={setPage1}
                  setRowsPerPage={setRowsPerPage1}
                  label={t('reminders_per_page')}
                  count={paymentTermsList?.total_rows}
                />
              </Grid>
            </Grid>
          </>
        ) : (
          <NoData value={t('payment terms')} />
        )}
      </PermissionsGate>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default PaymentTerms;
