import React, { useCallback, useEffect, useState } from 'react';
import { Autocomplete, Grid, IconButton, MenuItem, TextField, Button, Box } from '@mui/material';

import { useRef } from 'react';
import moment from 'moment';
import { t } from 'i18next';

import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import PatientInvoiceTable, { insuranceValue } from './PatientInvoiceTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ExportInvoice, GetInvoices } from './config/PatientInvoiceApi';
import { boxWrapper, HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handlePatientInvoiceFilter, handlePatientInvoiceResetFilter } from './config/PatientInvoiceSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { GetBusinessUnitList } from '../appointments/config/PatientAptApi';
import { fNumber } from 'src/utils/formatNumber';
import { checkInvoiceType } from 'src/features/billing-new/invoices/invoice-table';
import { statusColor } from 'src/features/billing-new/invoices/invoice-table/StatusChip';

const InvoiceMain = () => {
  const dispatch = useDispatch();
  const [aptStatusList, setAptStatusList] = useState([]);

  const fetchData = useRef(false);

  const { patientInvoiceFilters, invoiceList } = useSelector((state) => state.PatientInvoiceSlice);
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
    dispatch(handlePatientInvoiceFilter(args));
  };

  const fetchList = (bsUnit) => {
    setLoading(true);

    const obj = {
      start_date: patientInvoiceFilters?.start_date
        ? moment(patientInvoiceFilters?.start_date).format('DD-MM-YYYY')
        : '',
      end_date: patientInvoiceFilters?.end_date ? moment(patientInvoiceFilters?.end_date).format('DD-MM-YYYY') : '',
      patient_id: patientData?.id || '',
      business_unit_id: patientInvoiceFilters?.business_unit_id?.id || bsUnit?.id || '',
      paid_status: patientInvoiceFilters?.paid_status || '',
      invoice_number: patientInvoiceFilters?.invoice_number || '',
      search: patientInvoiceFilters?.search || '',
      bill_type: patientInvoiceFilters?.bill_type || '',
      appointment_number: patientInvoiceFilters?.appointment_number || '',
      ...body,
    };

    dispatch(GetInvoices(obj))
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
          value={patientInvoiceFilters?.business_unit_id || null}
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
          name="appointment_id"
          label={t('Appointment Id')}
          placeholder="12345"
          required={false}
          inputValue={patientInvoiceFilters?.appointment_id || ''}
          changehandler={(value) => handleFilter({ check: 'appointment_id', value })}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="search"
          label={t('search')}
          placeholder="Search..."
          required={false}
          inputValue={patientInvoiceFilters?.search || ''}
          changehandler={(value) => handleFilter({ check: 'search', value })}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="invoice_number"
          label={t('invoice_number')}
          placeholder="12345"
          required={false}
          inputValue={patientInvoiceFilters?.invoice_number || ''}
          changehandler={(value) => handleFilter({ check: 'invoice_number', value })}
        />
      </Grid>

      {/* for the time  comment */}
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="paid_status"
          label={t('paid_status')}
          value={patientInvoiceFilters?.paid_status || ''}
          changeHandler={(value) => handleFilter({ check: 'paid_status', value })}
          displayEmpty
        >
          <MenuItem value="">All</MenuItem>
          {['Draft', 'Paid', 'Unpaid', 'Partially Paid', 'Cancelled', 'Deleted'].map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label={t('bill_type')}
          changeHandler={(value) => handleFilter({ check: 'bill_type', value })}
          value={patientInvoiceFilters.bill_type || ''}
        >
          <MenuItem value="">All</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={patientInvoiceFilters.start_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'start_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={patientInvoiceFilters.end_date || ''}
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
    dispatch(handlePatientInvoiceResetFilter());
  };

  const downloadExcel = async () => {
    dispatch(
      ExportInvoice({
        start_date: patientInvoiceFilters?.start_date
          ? moment(patientInvoiceFilters?.start_date).format('DD-MM-YYYY')
          : '',
        end_date: patientInvoiceFilters?.end_date ? moment(patientInvoiceFilters?.end_date).format('DD-MM-YYYY') : '',
        patient_id: patientData?.id || '',
        business_unit_id: patientInvoiceFilters?.business_unit_id?.id || '',
        paid_status: patientInvoiceFilters?.paid_status || '',
        invoice_number: patientInvoiceFilters?.invoice_number || '',
        search: patientInvoiceFilters?.search || '',
        bill_type: patientInvoiceFilters?.bill_type || '',
        appointment_number: patientInvoiceFilters?.appointment_number || '',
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
              row?.invoice_status !== 'Draft'
                ? `INV-${row?.invoice_number}`
                : `${t('drft')} - ${row?.draft_number}` || '-',

              row?.create_date ? getDateFormate(new Date(row?.create_date)) : '',

              row?.practitioners?.map((i) => i?.staff_information?.name || ''),

              // `${insuranceValue(row)?.newValue || ''} `,
              checkInvoiceType(row),
              fNumber(insuranceValue(row)?.totalNet) || 0,
              fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) ||
                0,
              row?.invoice_status !== 'Draft'
                ? fNumber(row?.cash_invoice_information?.pending_amount)
                : fNumber(insuranceValue(row)?.totalDue) || 0,
              statusColor(row).statusType,
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['No', 'Date', 'Practitioner', 'Bill Type', 'Net Amt.', 'Receipt Amt.', 'Due Amt.', 'Status'],
            ...(flattenedArray || []),
          ],
          'Invoices'
        );
      });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('invoices')}</HeadTitle>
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
      <Box sx={boxWrapper}>
        <PatientInvoiceTable
          tableData={invoiceList || []}
          filters={isShow ? filters : ''}
          loading={loading}
          fetchList={fetchList}
          totalRows={totalRows}
          handlePageChange={handlePageChange}
          handlePerRowsChange={handlePerRowsChange}
        />
      </Box>
    </>
  );
};

export default InvoiceMain;
const billTypeList = ['Cash', 'Insurance', 'Credit'];
