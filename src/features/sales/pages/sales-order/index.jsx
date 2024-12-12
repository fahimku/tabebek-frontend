import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import SalesOrderFilters from './sales-order-table/SalesOrderFilters';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { useLocation } from 'react-router-dom';
import { GetSalesOrders } from './config/SalesOrderApi';
import { handleSaleFilters } from './config/SalesOrderSlice';
import SalesOrderHeader from './sales-order-table/SalesOrderHeader';
import SalesOrderTable from './sales-order-table';

const SalesOrders = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const fetchData = useRef(false);
  const { salesOrderList, salesFilterObj } = useSelector((state) => state.SalesOrderSlice);
  // console.log(roleHasPermissionList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const fetchList = (sPoint, limit) => {
    setLoading(true);
    var sDate = salesFilterObj.start_date ? moment(salesFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = salesFilterObj.end_date ? moment(salesFilterObj.end_date).format('DD-MM-YYYY') : '';
    const body = {
      ...salesFilterObj,
      start_date: sDate,
      end_date: eDate,
      patient_id: salesFilterObj.patient_id?.id || '',
      staff_id: salesFilterObj.staff_id?.id || '',
      created_by_id: salesFilterObj.created_by_id?.id || '',
      appointment_number: salesFilterObj.appointment_number || '',
      business_unit_id: '',
      customer_id: '',
      start_point: sPoint,
      limit: limit,
    };
    dispatch(GetSalesOrders(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList(0, 10);
  }, []);

  const handlePageChange = (page) => {
    dispatch(
      handleSaleFilters({
        check: 'changeValue',
        name: 'start_point',
        value: page - 1,
      })
    );
    fetchList(page - 1, 10);
  };

  const handlePerRowsChange = (newPerPage, page) => {
    page = 0;
    dispatch(
      handleSaleFilters({
        check: 'changeValue',
        name: 'start_point',
        value: 0,
      })
    );
    dispatch(
      handleSaleFilters({
        check: 'changeValue',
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
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      order_number: '',
      status: '',
      appointment_number: '',
      business_unit_id: '',
      customer_id: '',
    };
    dispatch(
      handleSaleFilters({
        check: 'replaceObj',
        value: body,
      })
    );
    dispatch(GetSalesOrders(body))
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
      <SalesOrderHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} />
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop={0}>
          {isShow && (
            <Grid item xs={12}>
              <SalesOrderFilters isClear={isClear} setIsClear={setIsClear} fetchList={fetchList} />
            </Grid>
          )}
          <Grid item xs={12}>
            <SalesOrderTable
              tableData={salesOrderList?.data}
              loading={loading}
              totalRows={totalRows}
              handlePageChange={handlePageChange}
              handlePerRowsChange={handlePerRowsChange}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default SalesOrders;
