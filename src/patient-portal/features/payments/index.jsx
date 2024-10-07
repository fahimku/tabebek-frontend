import React, { useCallback, useEffect, useState } from 'react';
import { Autocomplete, Grid, IconButton, MenuItem, TextField, Button } from '@mui/material';

import { useRef } from 'react';
import moment from 'moment';
import { t } from 'i18next';

import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import PatientPaymentTable, { insuranceValue } from './PatientPaymentTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ExportReceipt, GetReceipts } from './config/PatientPaymentsApi';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';

import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handlePatientPaymentFilter, handlePatientPaymentResetFilter } from './config/PatientPaymentsSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { GetBusinessUnitList } from '../appointments/config/PatientAptApi';
import { fNumber } from 'src/utils/formatNumber';
import { checkInvoiceType } from 'src/features/billing-new/invoices/invoice-table';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';

const PaymentMain = () => {
  const dispatch = useDispatch();
  const [aptStatusList, setAptStatusList] = useState([]);

  const fetchData = useRef(false);

  const { patientPaymentFilters, paymentList } = useSelector((state) => state.PatientPaymentsSlice);
  const { patientData } = useSelector((state) => state.PatientAuthSlice);
  const { businessUnitList } = useSelector((state) => state.PatientAptSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [menu, setMenu] = useState(null);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const handleFilter = (args) => {
    dispatch(handlePatientPaymentFilter(args));
  };

  const fetchList = (bsUnit) => {
    setLoading(true);

    const obj = {
      start_date: patientPaymentFilters?.start_date
        ? moment(patientPaymentFilters?.start_date).format('DD-MM-YYYY')
        : '',
      end_date: patientPaymentFilters?.end_date ? moment(patientPaymentFilters?.end_date).format('DD-MM-YYYY') : '',
      patient_id: patientData?.id || '',
      business_unit_id: patientPaymentFilters?.business_unit_id?.id || bsUnit?.id || '',
      receipt_number: patientPaymentFilters?.receipt_number || '',
      ...body,
    };

    dispatch(GetReceipts(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchData.current) return;

    fetchData.current = true;

    let bsUnit = businessUnitList?.length > 0 ? businessUnitList[0] : '';

    // Fetch business units if the list is empty
    if (!businessUnitList || businessUnitList.length === 0) {
      dispatch(GetBusinessUnitList())
        .unwrap()
        .then(({ data }) => {
          if (data?.success && data?.data?.length > 0) {
            bsUnit = data.data[0]; // Set the first business unit from the fetched list
            handleFilter({ check: 'business_unit_id', value: bsUnit });
            fetchList(bsUnit);
          }
        })
        .catch((error) => {
          console.error('Error fetching business units: ', error);
        });
    } else {
      handleFilter({ check: 'business_unit_id', value: bsUnit });
      fetchList(bsUnit);
    }
  }, []);

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          id="business_unit_id"
          options={businessUnitList}
          size="small"
          getOptionLabel={(option) => option?.name || businessUnitList[0]?.name || ''}
          value={patientPaymentFilters?.business_unit_id || null}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          onChange={(_, value) => {
            handleFilter({ check: 'business_unit_id', value });
          }}
          // disableClearable
          renderInput={(params) => (
            <TextField
              focused
              size="small"
              {...params}
              label={t('Branch')}
              variant="outlined"
              placeholder="Select Branch"
            />
          )}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="receipt_number"
          label={t('receipt_number')}
          placeholder="12345"
          required={false}
          inputValue={patientPaymentFilters?.receipt_number || ''}
          changehandler={(value) => handleFilter({ check: 'receipt_number', value })}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={patientPaymentFilters.start_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'start_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={patientPaymentFilters.end_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'end_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );

  const clearFilters = () => {
    dispatch(handlePatientPaymentResetFilter());
  };

  const downloadExcel = async () => {
    dispatch(
      ExportReceipt({
        start_date: patientPaymentFilters?.start_date
          ? moment(patientPaymentFilters?.start_date).format('DD-MM-YYYY')
          : '',
        end_date: patientPaymentFilters?.end_date ? moment(patientPaymentFilters?.end_date).format('DD-MM-YYYY') : '',
        patient_id: patientData?.id || '',
        business_unit_id: patientPaymentFilters?.business_unit_id?.id || '',
        receipt_number: patientPaymentFilters?.receipt_number || '',
        ...body,
      })
    )
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              row?.receipt_status === 'Approved' || row?.receipt_status === 'Cancelled'
                ? `REC - ${row?.receipt_number || ''}`
                : `DRFT - ${row?.draft_number || ''}` || '-',
              row?.create_date ? getDateFormate(new Date(row?.create_date)) : '',

              row?.customer_information?.name,
              fNumber(row?.advance_amount),
              fNumber(row?.receipt_amount),
              row?.payment_method_information?.map((i) => i?.mode)?.toString() || '-',
              row?.payment_method_information?.map((i) => i?.payment_transaction_id)?.toString() || '-',
              row?.type || '-',
              row?.receipt_status || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'No.',
              'Date',
              'Patient',
              'Customer',
              'Advance Amt.',
              'Receipt Amt.',
              'Payment Method',
              'Reference No.',
              'Payment Type',
              'Status',
            ],
            ...(flattenedArray || []),
          ],
          'Payments'
        );
      });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('payments')}</HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={() => clearFilters()}>
            <FilterAltOffIcon />
          </IconButton>

          <IconButton>
            <MoreIcon onClick={(e) => setMenu(e.currentTarget)} />
          </IconButton>
          <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => downloadExcel()}>{t('export')}</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <PatientPaymentTable
        tableData={paymentList || []}
        filters={isShow ? filters : ''}
        loading={loading}
        fetchList={fetchList}
        totalRows={totalRows}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />
    </>
  );
};

export default PaymentMain;
