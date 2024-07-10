import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import ServiceOrderTable from './service-order-table';
import ServiceOrderHeader from './service-order-table/ServiceOrderHeader';
import ServiceOrderFilters from './service-order-table/ServiceOrderFilters';
import { GetServiceOrders } from './config/ServiceOrderApi';
import { handleSOFilters } from './config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const ServiceOrders = () => {
  const dispatch = useDispatch();
  const fetchData = useRef(false);
  const { serviceOrderList, soFilterObj } = useSelector((state) => state.ServiceOrderSlice);
  // console.log(roleHasPermissionList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const fetchList = (body) => {
    setLoading(true);
    var sDate = body.start_date ? moment(body.start_date).format('DD-MM-YYYY') : '';
    var eDate = body.end_date ? moment(body.end_date).format('DD-MM-YYYY') : '';
    dispatch(
      GetServiceOrders({
        ...body,
        start_date: sDate,
        end_date: eDate,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        } else {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList(soFilterObj);
  }, []);

  const handlePageChange = useCallback((page) => {
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'start_point',
        value: page - 1,
      })
    );
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'start_point',
        value: 0,
      })
    );
    dispatch(
      handleSOFilters({
        check: 'changeValue',
        name: 'limit',
        value: newPerPage,
      })
    );
  }, []);

  const handleRefresh = () => {
    setIsShow(true);
    setIsClear(true);
    const body = {
      start_point: 0,
      limit: 10,
      appointment_id: '',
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
    };
    dispatch(
      handleSOFilters({
        check: 'replaceObj',
        value: body,
      })
    );
    fetchList(body);
  };

  return (
    <>
      <ServiceOrderHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} />
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop={0}>
          {isShow && (
            <Grid item xs={12}>
              <ServiceOrderFilters isClear={isClear} setIsClear={setIsClear} fetchList={fetchList} />
            </Grid>
          )}
          <Grid item xs={12}>
            <ServiceOrderTable
              tableData={serviceOrderList?.data}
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

export default ServiceOrders;
