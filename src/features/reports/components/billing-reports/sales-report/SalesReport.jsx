import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import {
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
import SalesRptTable, { calcTotalTax, calcTotalVatExmpt, getCompName, getPaymentMethod } from './SalesRptTable';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import SalesReportFooter, { invSalesRptFooterCalc } from './SalesReportFooter';
import { GetApptServiceType } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import { handleSetFooterData } from 'src/features/reports/config/ReportsSlice';
import { handleServiceArr } from 'src/features/schedules/pages/appointment-classes/add-update-appt-class';
import { GetBusinessUnitSpecialities } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';

const SalesReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      type: '',
      staff_id: '',
      credit_company_id: '',
      insurance_company_id: '',
      speciality_id: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
      service_type: '',
      status: '',
      zatca_status: '',
      section: 'All',
    },
  });
  const { businessUnitSpecialitiesList } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, salesReportList, reportBUCreditList, reportBUInsuranceList, footerDataInformation } =
    useSelector((state) => state.ReportsSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedServiceType, setSelectedServiceType] = useState([]);
  const [data, setData] = useState(null);

  const body = {
    business_unit_id: watch('business_unit_id') || '',
    credit_company_id: watch('credit_company_id') || '',
    staff_id: watch('staff_id') || '',
    insurance_company_id: watch('insurance_company_id') || '',
    speciality_id: watch('speciality_id')?.id ? [watch('speciality_id')?.id] : [],
    patient_id: watch('patient_id'),
    type: watch('type'),
    start_point: 0,
    limit: rowsPerPage,
    status: 'Approved',
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    service_type: watch('service_type') || '',
    zatca_status: watch('zatca_status') || '',
    section: watch('section') || '',
  };

  const fetchList = () => {
    setLoading(true);
    const sDate = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    const eDate = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.business_unit_id = watch('business_unit_id')?.id || '';
    body.insurance_company_id = watch('insurance_company_id')?.id || '';
    body.speciality_id = watch('speciality_id')?.id ? [watch('speciality_id')?.id] : [];
    body.credit_company_id = watch('credit_company_id')?.id || '';
    body.staff_id = watch('staff_id') || '';
    body.patient_id = watch('patient_id') || '';
    body.type = watch('type') || '';
    body.start_date = sDate;
    body.end_date = eDate;
    body.service_type = watch('service_type') || '';
    body.zatca_status = watch('zatca_status') === 'All' ? '' : watch('zatca_status') || '';
    body.section = watch('section') === 'All' ? '' : watch('section') || '';
    body.status = 'Approved' || '';
    // body.status = watch('status') === 'All' ? '' : watch('status') === 'Completed' ? 'Approved' : watch('status') || '';
    dispatch(GetSalesReport(body))
      .unwrap()
      .then(({ data }) => {
        dispatch(handleSetFooterData(data));
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(GetApptServiceType());

    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetReportBUCredit(buId));
          dispatch(GetReportBUInsurance(buId));
          dispatch(GetBusinessUnitSpecialities(buId));

          const body = {
            business_unit_id: buId,
            credit_company_id: watch('credit_company_id') || '',
            staff_id: watch('staff_id') || '',
            insurance_company_id: watch('insurance_company_id') || '',
            speciality_id: watch('speciality_id')?.id ? [watch('speciality_id')?.id] : [],
            start_point: 0,
            patient_id: watch('patient_id') || '',
            limit: 10,
            type: watch('type') || '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
            service_type: watch('service_type') || '',
            zatca_status: watch('zatca_status') || '',
            section: watch('section') === 'All' ? '' : watch('section') || '',
            status: 'Approved' || '',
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

  const downloadExcel = async () => {
    let allData = [];
    const sDate = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    const eDate = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    const totalPages = Math.ceil(totalRows / 1000); // Ensure we fetch all pages
    const bodyTemplate = {
      business_unit_id: watch('business_unit_id')?.id || '',
      credit_company_id: watch('credit_company_id')?.id || '',
      staff_id: watch('staff_id') || '',
      insurance_company_id: watch('insurance_company_id')?.id || '',
      speciality_id: watch('speciality_id')?.id ? [watch('speciality_id')?.id] : [],
      patient_id: watch('patient_id') || '',
      type: watch('type') || '',
      start_date: sDate,
      end_date: eDate,
      section: watch('section') === 'All' ? '' : watch('section') || '',
      status: 'Approved' || '',
      service_type: watch('service_type') || '',
    };
    // Fetch all pages sequentially
    for (let i = 0; i < totalPages; i++) {
      const body = { ...bodyTemplate, start_point: i, limit: 1000 }; // Adjust start point for pagination

      try {
        const { data } = await dispatch(GetExcelSalesReport(body)).unwrap();

        setData(data);
        if (data?.success && data?.data?.length) {
          allData = allData.concat(data.data); // Collect data properly
        }
      } catch (error) {
        console.error(`Error fetching page ${i + 1}:`, error);
      }
    }

    // Process the collected data into an Excel file
    if (allData.length >= totalRows) {
      // console.log(allData?.length); // Function to handle the XLSX processing
      processExcel(allData);
    }
  };

  const processExcel = async (allData) => {
    const flattenedArray =
      allData &&
      allData?.length > 0 &&
      allData?.reduce((result, row) => {
        // Add speciality to the result array

        var crdtSum = 0;
        row?.credit_note_information?.map((i) => {
          crdtSum += i?.cash_credit_invoice_information?.net_amount || 0;
        });

        const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
        result.push([
          row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
          row?.appointment_information?.map((i) => i?.appointment_id)?.toString() || '-',
          row?.patient_information?.patient_mrn || '',
          `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
          row?.patient_information?.iqama_id_no,
          row?.patient_information?.country_name,
          buInfo(row)?.name || '',
          row?.staff_information?.map((i) => i?.staff_information?.name)?.toString(),
          row?.appointment_information?.map((i) => i?.service_type_information?.name)?.toString() || '-',
          isInvoiceType(row?.invoice_type),
          row?.zatca_status_info,
          getCompName(row),
          row?.invoice_number ? row?.invoice_number : row?.performa_number,
          row?.section === 'Credit Note' ? -row?.gross_amount : row?.gross_amount || 0,
          row?.discount_amount || 0,
          row?.section === 'Credit Note' ? -row?.net_before_vat : row?.net_before_vat,
          row?.section === 'Credit Note' ? -getFixedAmount(calcTotalTax(row)) : getFixedAmount(calcTotalTax(row)),
          row?.section === 'Credit Note'
            ? -getFixedAmount(calcTotalVatExmpt(row)?.totalVatExmpt)
            : getFixedAmount(calcTotalVatExmpt(row)?.totalVatExmpt) || 0,
          row?.section === 'Credit Note'
            ? -getFixedAmount(calcTotalVatExmpt(row)?.totalNetWithVat)
            : getFixedAmount(calcTotalVatExmpt(row)?.totalNetWithVat) || 0,
          crdtSum || 0,
          row?.invoice_status,
          getPaymentMethod(row)?.methodStr,
          getPaymentMethod(row)?.refStr,
          row?.invoice_information?.created_by,
        ]);

        return result;
      }, []);

    const {
      totalGrossAmt,
      totalDiscAmt,
      totalBeforeAmt,
      totalVatAmt,
      totalVatExmptAmt,
      totalNetAmt,
      totalCancelledAmt,
      totalCreditNetAmt,
      totalAmt,
    } = invSalesRptFooterCalc(footerDataInformation);

    flattenedArray?.push(
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Gross Sales',
        totalGrossAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Discounts',
        totalDiscAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Credit Notes',
        totalCreditNetAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Sales Before Vat',
        totalBeforeAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Vat Amount',
        totalVatAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Vat Exemption',
        totalVatExmptAmt || 0,
      ],
      [
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        'Sales With Vat',
        totalAmt || 0,
      ]
      // [
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   '',
      //   'Cancelled Amount',
      //   totalCancelledAmt || 0,
      // ],
      // ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', 'Total Amount', totalAmt || 0]
    );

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
          'Service Type',
          'Invoice Type',
          'Zatca Status',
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
        ...(flattenedArray || []),
      ],
      'SalesSummary'
    );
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            setValue('insurance_company_id', '');
            setValue('speciality_id', '');
            setValue('credit_company_id', '');
            dispatch(GetReportBUCredit(newValue?.id));
            dispatch(GetReportBUInsurance(newValue?.id));
            dispatch(GetBusinessUnitSpecialities(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        {/* <MuiAutoComplete
          name="staff_id"
          label={t('practitioner')}
          list={doctors}
          getOptionLabel={(option) => option?.name || ''}
          // changehandler={(newValue) => handleDoctorChange(newValue)}
          onOpen={() => {
            
              .unwrap()
              .then(({ data }) => {
                setDoctors(data?.data || []);
              });
          }}
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <MultiSelectDropDown
          name="staff_id"
          label={t('practitioner')}
          placeholder={'select multiple practitoner'}
          hideAfter={3}
          options={doctors && doctors.length > 0 ? doctors.map(({ name }) => name) : []}
          selected={selectedStatus.map(({ name }) => name) || []}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option || ''}
          control={control}
          onOpen={() => {
            dispatch(GetDoctorsBUApi(logedinBusinessunitList[0]?.id))
              .unwrap()
              .then(({ data }) => {
                setDoctors(data?.data || []);
              });
          }}
          setSelected={(value) => {
            // Find selected doctors by name
            const selectedDoctors = doctors.filter((doctor) => value.includes(doctor.name));

            // Extract the corresponding IDs
            const selectedDoctorIds = selectedDoctors.map((doctor) => doctor.id);

            setSelectedStatus(selectedDoctors);

            setValue('staff_id', selectedDoctorIds);
          }}
          optionLabel={'name'}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          list={businessUnitSpecialitiesList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.speciality_name || ''}
          onOpen={() => {
            if (businessUnitSpecialitiesList?.length === 0) {
              dispatch(GetBusinessUnitSpecialities(watch('business_unit_id')?.id || reportBUList[0]?.id));
            }
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          name="type"
          label={t('bill_type')}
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
      {(watch('type') === 'Insurance' || watch('type') === '') && (
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <MuiAutoComplete
            name="insurance_company_id"
            label={t('insurance_company')}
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
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <MuiAutoComplete
            name="credit_company_id"
            label={t('credit_company_name')}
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
      {/* <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="status"
          label={t('status')}
          list={paymentStatusList}
          getOptionLabel={(option) => option || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="zatca_status"
          label={t('Zatca Status')}
          list={['All', 'Reported', 'Not Reported']}
          getOptionLabel={(option) => option || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MultiSelectDropDown
          name="service_type"
          label={t('Service Type')}
          placeholder="Choose multiple"
          hideAfter={3}
          options={
            apptServiceTypeList && apptServiceTypeList?.length > 0 ? apptServiceTypeList?.map(({ name }) => name) : []
          }
          selected={selectedServiceType.map(({ name }) => name || '') || []}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option || ''}
          control={control}
          setSelected={(value) => {
            const updateStatus = apptServiceTypeList.filter((appt) => value?.includes(appt.name));
            setSelectedServiceType(updateStatus);
            setValue(
              'service_type',
              updateStatus?.map((item) => item.id)
            );
          }}
          optionLabel={'name'}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="section"
          label={t('section')}
          list={paymentSectionList}
          getOptionLabel={(option) => option || ''}
          // changehandler={(newValue) => handlePaymentMode(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          onChange={(newValue) => setValue('start_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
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
            {t('sales_summary')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>

            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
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
        <SalesReportFooter calcInfo={salesReportList} />
      </Box>
    </>
  );
};

export default SalesReport;

const paymentStatusList = ['All', 'Completed', 'Cancelled'];
const paymentSectionList = ['All', 'Invoice', 'Credit Note'];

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
