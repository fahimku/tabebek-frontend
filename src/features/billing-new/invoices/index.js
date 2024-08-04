import { useRef } from 'react';
import { Box, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { GetNewInvoices } from './config/InvoiceApi';
import { handleInvFilters, handleInvoiceStatus } from './config/InvoiceSlice';
import InvoiceTable from './invoice-table';
import InvTableHeader from './invoice-table/InvTableHeader';
import InvTableFilters from './invoice-table/InvTableFilters';
import moment from 'moment';

const Invoices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const { invoiceList, invFilterObj } = useSelector((state) => state.InvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;
  // console.log(invoiceList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const fetchList = (sPoint, limit) => {
    setLoading(true);
    var sDate = invFilterObj.start_date ? moment(invFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = invFilterObj.end_date ? moment(invFilterObj.end_date).format('DD-MM-YYYY') : '';

    const body = {
      ...invFilterObj,
      start_point: sPoint,
      limit: limit,
      invoice_number: invFilterObj?.invoice_number || '',
      search: invFilterObj?.search || '',
      bill_type: invFilterObj?.bill_type || '',
      start_date: sDate,
      end_date: eDate,
      patient_id: invFilterObj?.patient_id?.id || '',
      staff_id: invFilterObj?.staff_id?.id || '',
      draft_number: invFilterObj?.draft_number || '',
      created_by_id: invFilterObj?.created_by_id?.id || '',
      approved_by_id: invFilterObj?.approved_by_id?.id || '',
      invoice_status: invFilterObj?.invoice_status || '',
    };

    dispatch(GetNewInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.appointment_id) {
      dispatch(
        handleInvFilters({
          check: 'CHANGE_VALUE',
          name: 'appointment_number',
          value: state?.appointment_id,
        })
      );
      fetchList(0, 10);
    } 
    // else if (state?.appointment_id) {
    //   fetchList(0, 10);
    // } 
    else {
      fetchList(0, 10);
    }
    dispatch(handleInvoiceStatus(false));
  }, []);

  const handlePageChange = useCallback((page) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'start_point',
        value: page - 1,
      })
    );
    fetchList(page - 1, 10);
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'start_point',
        value: 0,
      })
    );
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'limit',
        value: newPerPage,
      })
    );
    fetchList(0, newPerPage);
  }, []);

  const handleRefresh = () => {
    setIsShow(true);
    setIsClear(true);
    setLoading(true);
    const body = {
      start_point: 0,
      limit: 10,
      invoice_number: '',
      search: '',
      bill_type: '',
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      draft_number: '',
      created_by_id: '',
      approved_by_id: '',
      invoice_status: '',
      appointment_number:''
    };
    dispatch(
      handleInvFilters({
        check: 'REPLACE_OBJ',
        value: body,
      })
    );
    dispatch(GetNewInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  return (
    <>
      <InvTableHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} />
      <Box sx={invoiceWrapper}>
        <Grid container spacing={2} marginTop={0}>
          {isShow && (
            <Grid item xs={12}>
              <InvTableFilters isClear={isClear} setIsClear={setIsClear} fetchList={fetchList} />
            </Grid>
          )}
        </Grid>
        <Grid item xs={12}>
          <InvoiceTable
            tableData={invoiceList?.data}
            loading={loading}
            totalRows={totalRows}
            handlePerRowsChange={handlePerRowsChange}
            handlePageChange={handlePageChange}
          />
        </Grid>
      </Box>
    </>
  );
};

export default Invoices;

export const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '24px',
};
