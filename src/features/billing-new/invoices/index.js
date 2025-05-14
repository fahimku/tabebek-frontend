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
import { boxWrapper } from 'src/services/shared/sharedStyle';

const Invoices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { invoiceList, invFilterObj } = useSelector((state) => state.InvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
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
      // business_unit_id: invFilterObj.business_unit_id?.id ? [invFilterObj.business_unit_id?.id] : [],
      business_unit_id: logedInBUObj?.id ? [logedInBUObj?.id] : [],
      customer_id: '',
      module: 'Billing Section',
      section: invFilterObj?.section?.length > 0 ? [invFilterObj?.section] : [],
      // section: ['Invoice', 'So Return', 'Credit Note'],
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
    fetchList(0, 10);
    dispatch(handleInvoiceStatus(false));
  }, []);

  const handlePageChange = (page) => {
    dispatch(
      handleInvFilters({
        check: 'CHANGE_VALUE',
        name: 'start_point',
        value: page - 1,
      })
    );
    fetchList(page - 1, 10);
  };

  const handlePerRowsChange = (newPerPage, page) => {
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
  };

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
      zatca_status: '',
      invoice_status: '',
      appointment_number: '',
      business_unit_id: '',
      customer_id: '',
      module: 'Billing Section',
      section: [],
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
      <Box sx={boxWrapper}>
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
            fetchList={fetchList}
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
