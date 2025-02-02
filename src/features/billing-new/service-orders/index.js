import React, { useEffect, useRef, useState } from 'react';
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
import { useLocation } from 'react-router-dom';

const ServiceOrders = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const fetchData = useRef(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { serviceOrderList, soFilterObj } = useSelector((state) => state.ServiceOrderSlice);
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  // console.log(roleHasPermissionList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const fetchList = (sPoint, limit) => {
    setLoading(true);
    var sDate = soFilterObj.start_date ? moment(soFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = soFilterObj.end_date ? moment(soFilterObj.end_date).format('DD-MM-YYYY') : '';
    const body = {
      ...soFilterObj,
      start_date: sDate,
      end_date: eDate,
      patient_id: soFilterObj.patient_id?.id || '',
      staff_id: soFilterObj.staff_id?.id || '',
      created_by_id: soFilterObj.created_by_id?.id || '',
      appointment_number: soFilterObj.appointment_number || '',
      // business_unit_id: soFilterObj.business_unit_id?.id ? [soFilterObj.business_unit_id?.id] : [],
      business_unit_id: logedInBUObj?.id ? [logedInBUObj?.id] : [],
      customer_id: '',
      start_point: sPoint,
      limit: limit,
    };
    dispatch(GetServiceOrders(body))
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
      handleSOFilters({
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
      business_unit_id: [],
      customer_id: '',
    };
    dispatch(
      handleSOFilters({
        check: 'replaceObj',
        value: body,
      })
    );
    dispatch(GetServiceOrders(body))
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
