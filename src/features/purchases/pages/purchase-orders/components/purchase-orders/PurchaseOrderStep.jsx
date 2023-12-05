import React, { useEffect, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import DropDown from '../../../../../../components/ui/DropDown';
import MuiIcon from '../../../../../../components/ui/MuiIcon';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import NoData from '../../../../../../components/ui/NoData';
import MuiTable from '../../../../../../components/ui/MuiTable';
import { GetPurchaseOrders, SearchPurchaseVendors, SearchPurchaseProducts } from '../../config/PurchasesApi';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday } from 'src/constants/helper';

const PurchaseOrderStep = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    search: '',
    start_point: 0,
    limit: 10,
    start_date: getToday(),
    end_date: getToday(),
    type: 'Active',
    vendor_id: '',
  });
  const { purchaseOrdersList } = useSelector((state) => state.PurchasesSlice);
  console.log(purchaseOrdersList);

  const [show, setShow] = useState(false);

  const body = {
    search: '',
    start_point: 0,
    limit: 10,
    start_date: '',
    end_date: '',
    type: 'Active',
    vendor_id: '',
  };

  useEffect(() => {
    // dispatch(SearchPurchaseVendors('ven'));
    // dispatch(SearchPurchaseProducts('pro'));

    // dispatch(RandomGeneratedCode('purchase_order_number'));

    dispatch(GetPurchaseOrders(body));
  }, []);

  const handleFilter = (data) => {
    console.log(data);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
        <Grid item xs={12} marginTop={2}>
          <TitleWrapper>
            <HeadTitle>
              {/* <GoBack to="/reports" /> */}
              {t('purchase Orders')}
            </HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text={t('create new')}
                width="7rem"
                height="2rem"
                onClick={() => navigate('/purchase-orders/add-purchase-orders')}
              />
              <IconButton onClick={(event) => setShow(event.currentTarget)}>
                <MoreIcon />
              </IconButton>

              {/* menu */}
              <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                <MenuItem>export as pdf</MenuItem>
                <MenuItem>export as excel</MenuItem>
              </DropDown>
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="search"
            label={t('Order No.')}
            placeholder="search"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            maxDate={watch('end_date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="end_date"
            label={t('End Date')}
            minDate={watch('start_date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn text={t('filter')} />
        </Grid>
        <Grid item xs={12}>
          {[1, 2, 3, 4]?.length !== 0 ? (
            <>
              <MuiTable headlist={serviceTitles}>
                {[1, 2, 3]?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.organization_name}</TableCell>
                    <TableCell>{item?.customer_code}</TableCell>
                    <TableCell>{item?.primary_email_id}</TableCell>
                    <TableCell>{item?.balance}</TableCell>
                    <TableCell>{item?.overdue}</TableCell>
                    <TableCell></TableCell>
                    <TableCell align="center"></TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("services_per_page")}
              count={customersList?.total_rows}
            /> */}
            </>
          ) : (
            <NoData value={t('vendors')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseOrderStep;
const serviceTitles = ['order no.', 'vendor name', 'issue date', 'amount', 'balance', 'overdue', 'status', 'action'];
