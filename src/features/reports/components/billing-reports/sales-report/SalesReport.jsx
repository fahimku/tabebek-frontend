import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import {
  ExportSalesSummary,
  GetDoctorsBUApi,
  GetExcelSalesReport,
  GetReportBUApi,
  GetReportBUCredit,
  GetReportBUInsurance,
  GetSalesReport,
} from '../../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import SalesRptTable, { calcTotalVatExmpt, getCompName, getPaymentMethod } from './SalesRptTable';
import InvServiceSalesRptTableFooter from '../invoice-service-sales-report/InvServiceSalesRptTableFooter';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import moment from 'moment';
import { fNumber } from 'src/utils/formatNumber';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const SalesReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      type: '',
      statff_id: '',
      credit_company_id: '',
      insurance_company_id: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, salesReportList, reportBUCreditList, reportBUInsuranceList } = useSelector(
    (state) => state.ReportsSlice
  );

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [doctors, setDoctors] = useState([]);

  const body = {
    business_unit_id: watch('business_unit_id') || '',
    credit_company_id: watch('credit_company_id') || '',
    statff_id: watch('statff_id') || '',
    insurance_company_id: watch('insurance_company_id') || '',
    patient_id: watch('patient_id'),
    type: watch('type'),
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || '';
    body.insurance_company_id = watch('insurance_company_id')?.id || '';
    body.credit_company_id = watch('credit_company_id')?.id || '';
    body.statff_id = watch('statff_id')?.id || '';
    body.patient_id = watch('patient_id') || '';
    body.type = watch('type') || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetSalesReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetReportBUCredit(buId));
          dispatch(GetReportBUInsurance(buId));

          const body = {
            business_unit_id: buId,
            credit_company_id: '',
            statff_id: '',
            insurance_company_id: '',
            start_point: 0,
            patient_id: '',
            limit: 10,
            type: '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetSalesReport(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const handleFilters = () => {
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    if (reportBUList?.length !== 0) fetchList();
    setRowsPerPage(newPerPage);
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const handleBillType = (newValue) => {
    if (newValue === 'Cash') body.type = newValue;
    else if (newValue === 'Insurance') {
      body.type = 'Insurance,Cash Insurance,Credit Insurance';
    } else {
      body.type = 'Credit,Credit Insurance,Cash Credit';
    }
  };

  // const downloadExcel = () => {
  //   const body = {
  //     business_unit_id: watch('business_unit_id')?.id || '',
  //     credit_company_id: watch('credit_company_id')?.id || '',
  //     insurance_company_id: watch('insurance_company_id')?.id || '',
  //     patient_id: watch('patient_id') || '',
  //     type: watch('type'),
  //     start_date: getDateFormate(watch('start_date')),
  //     end_date: getDateFormate(watch('end_date')),
  //   };
  //   dispatch(ExportSalesSummary(body));
  // };

  const downloadExcel = async () => {
    // set limit logic
    // const totalRecords = totalRows;
    // const batchSize = 500;

    // const recordsArray = [];
    // let currentBatch = [];

    // for (let i = 1; i <= totalRecords; i++) {
    //   // Push the current record to the current batch
    //   currentBatch.push(i);

    //   // If the current batch size reaches 1000 or it's the last record
    //   if (currentBatch.length === batchSize || i === totalRecords) {
    //     // Push the current batch to the records array
    //     recordsArray.push(currentBatch);

    //     // Reset the current batch
    //     currentBatch = [];
    //   }
    // }
    // console.log(recordsArray);

    const fetchPromises = [1].map(() => {
      const body = {
        business_unit_id: watch('business_unit_id')?.id || '',
        credit_company_id: watch('credit_company_id')?.id || '',
        statff_id: watch('statff_id')?.id || '',
        insurance_company_id: watch('insurance_company_id')?.id || '',
        patient_id: watch('patient_id') || '',
        type: watch('type'),
        start_date: getDateFormate(watch('start_date')),
        end_date: getDateFormate(watch('end_date')),
        start_point: 0, // Adjust this according to your API
        limit: totalRows,
      };

      return dispatch(GetExcelSalesReport(body))
        .unwrap()
        .then(({ data }) => data?.data);
    });
    try {
      const fetchArr = await Promise.all(fetchPromises);
      // console.log(fetchArr);

      const flattenedArray = fetchArr.reduce((result, rowData) => {
        if (Array.isArray(rowData)) {
          result.push(...rowData);
        }
        return result;
      }, []);

      const newArr =
        flattenedArray &&
        flattenedArray?.length > 0 &&
        flattenedArray?.reduce((result, row) => {
          // Add speciality to the result array

          var crdtSum = 0;
          row?.credit_note_information?.map((i) => {
            crdtSum += i?.cash_credit_invoice_information?.net_amount || 0;
          });

          const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
          result.push([
            moment(row?.create_date).format('DD-MM-YYYY'),
            row?.appointment_id,
            row?.patient_information?.patient_mrn || '',
            `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
            row?.patient_information?.iqama_id_no,
            row?.patient_information?.country_name,
            buInfo(row)?.name || '',
            row?.invoice_information?.practitioner_info,
            isInvoiceType(row?.invoice_type),
            getCompName(row),
            row?.invoice_number ? row?.invoice_number : row?.performa_number,
            fNumber(row?.gross_amount),
            fNumber(row?.discount_amount),
            row?.net_before_vat,
            calcTotalVatExmpt(row)?.totalVatExmpt > 0 ? 0 : getFixedAmount(row?.tax),
            calcTotalVatExmpt(row)?.totalVatExmpt,
            calcTotalVatExmpt(row)?.totalNetWithVat,
            crdtSum || 0,
            row?.invoice_status,
            getPaymentMethod(row)?.methodStr,
            getPaymentMethod(row)?.refStr,
            row?.invoice_information?.created_by,
          ]);

          return result;
        }, []);

      await handleDownloadXLSX(
        [
          [
            'Date',
            'Appt. ID',
            'Patient MRN',
            'Patient Name',
            'Patient ID',
            'Nationality',
            'Branch',
            'Practitioner',
            'Invoice Type',
            'Cash/Insurance/Creditor',
            'Invoice No.',
            'Gross Amt.',
            'Discount Amt.',
            'Net Before VAT',
            'Vat',
            'Vat Exemption',
            'Net Amt.',
            'Credit Note Amt.',
            'Status',
            'Payment Method',
            'Payment Reference Number',
            'Invoice Created By',
          ],
          ...(newArr || []),
        ],
        'SalesSummary'
      );
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            setValue('insurance_company_id', '');
            setValue('credit_company_id', '');
            dispatch(GetReportBUCredit(newValue?.id));
            dispatch(GetReportBUInsurance(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="type"
          label="Bill Type"
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Cash', 'Credit', 'Insurance'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="statff_id"
          label={t('Practitioner')}
          list={doctors}
          getOptionLabel={(option) => option?.name || ''}
          // changehandler={(newValue) => handleDoctorChange(newValue)}
          onOpen={() => {
            dispatch(GetDoctorsBUApi(userData?.default_login_business_unit_id))
              .unwrap()
              .then(({ data }) => {
                setDoctors(data?.data || []);
              });
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {(watch('type') === 'Insurance' || watch('type') === '') && (
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="insurance_company_id"
            label={t('Insurance Company')}
            disableClearable={true}
            list={reportBUInsuranceList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => dispatch(GetReportBUInsurance(watch('business_unit_id')?.id || reportBUList[0]?.id))}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {(watch('type') === 'Credit' || watch('type') === '') && (
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="credit_company_id"
            label={t('Credit Company')}
            disableClearable={true}
            list={reportBUCreditList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => dispatch(GetReportBUCredit(watch('business_unit_id')?.id || reportBUList[0]?.id))}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={watch('start_date')}
          onChange={(newValue) => setValue('start_date', newValue)}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          label={t('End Date')}
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn marginLeft="0px" text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Sales Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>

            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <Box mb={2}>{filters}</Box>
        <SalesRptTable
          tableData={salesReportList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <InvServiceSalesRptTableFooter calcInfo={salesReportList} />
      </Box>
    </>
  );
};

export default SalesReport;

{
  /* <Autocomplete
multiple
sx={insuranceStyle}
limitTags={1}
size="small"
options={reportBUCreditList}
disableCloseOnSelect={true}
getOptionLabel={(option) => option?.name}
value={selectedCreditors}
onChange={(_, newValue) => setSelectedCreditors(newValue)}
renderTags={(tagValue, getTagProps) =>
  tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
}
renderOption={(props, option, { selected }) => (
  <li {...props}>
    <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
  </li>
)}
renderInput={(params) => (
  <TextField focused {...params} label={t('Credit Company')} placeholder="Select multiple.." />
)}
/> */
}
