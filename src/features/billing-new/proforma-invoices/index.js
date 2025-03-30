import { Box, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import ProformaTableHeader from './proforma-invoice-table/ProformaTableHeader';
import { GetPerformaInvoices } from './config/ProformaInvoiceApi';
import ProformaTableFilters from './proforma-invoice-table/ProformaTableFilters';
import ProformaInvoiceTable from './proforma-invoice-table/ProformaInvoiceTable';
import { handleProformaFilters } from './config/ProformaInvoiceSlice';
import moment from 'moment';

const Proformas = () => {
  const dispatch = useDispatch();
  const fetchDataRef = useRef(false);
  const { performaInvoiceList, proformaFilterObj } = useSelector((state) => state?.ProformaInvoiceSlice);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  const fetchList = (sPoint, limit) => {
    setLoading(true);
    var sDate = proformaFilterObj.start_date ? moment(proformaFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = proformaFilterObj.end_date ? moment(proformaFilterObj.end_date).format('DD-MM-YYYY') : '';
    const body = {
      ...proformaFilterObj,
      start_date: sDate,
      end_date: eDate,
      patient_id: proformaFilterObj.patient_id?.id || '',
      staff_id: proformaFilterObj.staff_id?.id || '',
      created_by_id: proformaFilterObj.created_by_id?.id || '',
      approved_by_id: proformaFilterObj.approved_by_id?.id || '',
      appointment_number: proformaFilterObj.appointment_number || '',
      invoice_number: proformaFilterObj.invoice_number || '',
      business_unit_id: '',
      customer_id: '',
      insurance_id: proformaFilterObj.insurance_id?.id || '',
      credit_id: proformaFilterObj.credit_id?.id || '',
      invoice_status: '',
      start_point: sPoint,
      limit: limit,
    };
    dispatch(GetPerformaInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchDataRef.current) return;
    fetchDataRef.current = true;
    fetchList(0, 10);
  }, []);

  const handlePageChange = (page) => {
    dispatch(
      handleProformaFilters({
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
      handleProformaFilters({
        check: 'changeValue',
        name: 'start_point',
        value: 0,
      })
    );
    dispatch(
      handleProformaFilters({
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
      invoice_number: '',
      insurance_id: '',
      credit_id: '',
      invoice_status: '',
      status: '',
      appointment_number: '',
      zatca_status: '',
      business_unit_id: '',
      customer_id: '',
    };
    dispatch(
      handleProformaFilters({
        check: 'replaceObj',
        value: body,
      })
    );
    dispatch(GetPerformaInvoices(body))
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
      <ProformaTableHeader isShow={isShow} setIsShow={setIsShow} handleRefresh={handleRefresh} totalRows={totalRows} />
      <Box sx={boxWrapper}>
        <Grid container spacing={2} marginTop={0}>
          {isShow && (
            <Grid item xs={12}>
              <ProformaTableFilters isClear={isClear} setIsClear={setIsClear} fetchList={fetchList} />
            </Grid>
          )}
          <Grid item xs={12}>
            <ProformaInvoiceTable
              tableData={performaInvoiceList?.data}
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

export default Proformas;
