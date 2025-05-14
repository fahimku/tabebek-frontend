import React, { useEffect, useRef, useState } from 'react';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetCustomerLedger } from '../config/CustomerApi';
import moment from 'moment';
import { CustomerLFilters, CustomerLTable } from '../customer-ledger-table';
import { useForm } from 'react-hook-form';
import { handleCLedgerFilters } from '../config/CustomerSlice';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { voucherName } from '../customer-ledger-table/CustomerLTable';

const CustomerLedger = () => {
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { CLFilters, customerLedgerList } = useSelector((state) => state.CustomerSlice);

  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      business_unit_id: null,
      status: '',
    },
  });
  const [isShow, setIsShow] = useState(true);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  // On component load
  useEffect(() => {
    if (CLFilters) {
      Object.keys(CLFilters).forEach((key) => {
        setValue(key, CLFilters[key]);
      });
    }
  }, [CLFilters]);

  const fetchList = (data) => {
    setLoading(true);
    dispatch(handleCLedgerFilters(data));
    const body = {
      business_unit_id: data?.business_unit_id?.id ? [data?.business_unit_id?.id] : '',
      start_date: data?.start_date ? moment(data?.start_date).format('DD-MM-YYYY') : '',
      end_date: data?.end_date ? moment(data?.end_date).format('DD-MM-YYYY') : '',
      patient_id: '',
      account_id: '',
      transaction_number: data?.transaction_number || '',
      party_type: 'Customer',
      party_id: id,
      status: data?.status === 'All' ? '' : data?.status,
      start_point: 0,
      limit: 100000000000,
    };
    dispatch(GetCustomerLedger(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList(CLFilters);
  }, []);

  const handleRefresh = () => {
    setIsShow(true);
    setLoading(true);
    fetchList(CLFilters);
  };

  const handleCLFilters = (data) => {
    fetchList(data);
  };

  const downloadExcel = async () => {
    var flattenedArray = [];
    if (customerLedgerList?.length > 0) {
      flattenedArray = customerLedgerList?.reduce((result, row) => {
        var nameValue = row?.account_code
          ? `${row?.account_code || ''} - ${row?.account_name || ''} (${row?.account_other_name || ''})`
          : '';
        var balance = Number(row?.debit || 0) - Number(row?.credit || 0) || 0;
        var staticArr1 = [
          row?.total ? <b>{row?.total}</b> : voucherName(row),
          row?.transaction_id || '',
          nameValue || '',
          row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : '',
          row?.party_type_information?.name || '',
          'SAR',
          row?.total ? row?.debit : row?.debit || 0,
          row?.total ? row?.credit : row?.credit || 0,
          row?.total ? balance : balance,
        ];
        result.push([...staticArr1]);
        return result;
      }, []);
    }

    flattenedArray?.push([]);

    var mainTitles = ['Type', 'Journal', 'Account', 'Date', 'Party', 'Currency', 'Debit', 'Credit', 'Balance'];

    await handleDownloadXLSX([mainTitles, ...(flattenedArray || [])], 'CustomerLedger');
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          {/* <GoBack to="/reports" /> */}
          {/* {t('sales_summary')} */}
        </HeadTitle>
        <Wrapper>
          <IconButton onClick={(event) => setShow(event.currentTarget)}>
            <MoreIcon />
          </IconButton>

          {/* menu */}
          <DropDown ddlist={[]} control={show} setcontrol={setShow}>
            {/* <MenuItem disabled>{t('export_as_pdf')}</MenuItem> */}
            <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <Grid container spacing={2}>
        {isShow && (
          <Grid item xs={12}>
            <Grid
              container
              spacing={2}
              component="form"
              marginTop
              noValidate
              onSubmit={handleSubmit((data) => handleCLFilters(data))}
            >
              <CustomerLFilters control={control} watch={watch} setValue={setValue} />
            </Grid>
          </Grid>
        )}
        <Grid item xs={12}>
          <CustomerLTable tableData={customerLedgerList} loading={loading} />
        </Grid>
      </Grid>
    </>
  );
};

export default CustomerLedger;
