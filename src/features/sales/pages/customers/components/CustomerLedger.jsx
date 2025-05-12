import React, { useEffect, useRef, useState } from 'react';
import { t } from 'i18next';
import { useLocation, useParams } from 'react-router-dom';
import { Box, Grid } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetCustomerLedger } from '../config/CustomerApi';
import moment from 'moment';
import { CustomerLFilters, CustomerLTable } from '../customer-ledger-table';
import { useForm } from 'react-hook-form';
import { handleCLedgerFilters } from '../config/CustomerSlice';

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

  return (
    <>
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
