import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import NoData from 'src/components/ui/NoData';
import MuiTable from 'src/components/ui/MuiTable';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  GetDiscountReport,
  ExportDiscountSummary,
} from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate, getFixedAmount } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import MuiPagination from 'src/components/form/MuiPagination';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import DiscountRptTable from './DiscountRptTable';
import DiscountRptTableFooter from './DiscountRptTableFooter';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';

const DiscountReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
      bill_type: "",
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    selectedStaff,
    discountReportList,
  } = useSelector((state) => state.ReportsSlice);
  //   console.log(discountReportList);

  const [show, setShow] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedBranches, setSelectedBranches] = useState([]);

  const body = {
    business_unit_id: selectedBranches || [],
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id || null,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || null,
    bill_type: watch("bill_type") || "",
    starff_ids: [],
    start_point: 0,
    patient_id: '',
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')) || "",
    end_date: getDateFormate(watch('end_date')) || "",
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    var arr2 = []
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });

    body.business_unit_id = arr2 || [];
    body.speciality_id = watch('speciality_id')?.id || reportSpecialityList[0]?.id || null;
    body.sub_speciality_id = watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || null;
    body.bill_type = watch("bill_type") || '';
    body.starff_ids = arr;
    body.patient_id = watch('patient_id') || '';
    body.start_date = getDateFormate(watch('start_date')) || "";
    body.end_date = getDateFormate(watch('end_date')) || "";

    dispatch(GetDiscountReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });

    dispatch(
      handleSpSubSpStaff({
        check: 'sp',
        newData: reportSpecialityList[0],
      })
    );
  };

  useEffect(() => {
    if (userData?.id) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setSelectedBranches([data[0]])
          dispatch(GetBuSpSubSpAndStaff(buId))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                handleSpSubSpStaff({
                  check: 'sp',
                  newData: data[0],
                })
              );
              const body = {
                business_unit_id: [buId],
                speciality_id: data[0]?.id || null,
                sub_speciality_id: data[0]?.sub_specialities[0]?.id || null,
                starff_ids: [],
                start_point: 0,
                limit: 10,
                bill_type: data[0]?.bill_type || "",
                patient_id: watch('patient_id') || '',
                start_date: watch("start_date") || "",
                end_date: watch("end_date") || "",
              };
              dispatch(GetDiscountReport(body));
            });
        });
    }
  }, []);

  const hanldeFilters = () => {
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    if (reportBUList?.length !== 0 && reportSpecialityList?.length !== 0 && reportSubSpecialityList?.length !== 0) {
      fetchList();
    }
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    if (reportBUList?.length !== 0 && reportSpecialityList?.length !== 0 && reportSubSpecialityList?.length !== 0) {
      fetchList();
    }
    setRowsPerPage(newPerPage);
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: [...selectedBranches?.map(item => item?.id)] || [reportBUList[0]?.id],
      speciality_id: watch('speciality_id') || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id') || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_point: 0,
      limit: 10,
      bill_type: watch("bill_type") === "All" ? "" : watch("bill_type") || "",
      patient_id: watch('patient_id') || '',
      start_date: getDateFormate(watch('start_date')) || "",
      end_date: getDateFormate(watch('end_date')) || "",
    };
    dispatch(GetDiscountReport(body)).unwrap().then(({ data }) => {
      if (data?.success) {
        const flattenedArray = data?.data && data?.data?.length > 0 && data?.data?.reduce((result, row) => {
          const buInfo = (row) => JSON.parse(row?.invoice_information?.business_unit_info);
          result.push([
            moment(row?.invoice_date).format("DD-MM-YYYY") || "",
            `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.patient_name || ''}`,
            row?.patient_information?.iqama_id_no,
            row?.patient_information?.country_information?.name,
            row?.practitioners?.map(item => item?.staff_information?.name).join(","),
            buInfo(row)?.name,
            row?.invoice_number ? row?.invoice_number : row?.performa_number || '-',
            row?.service_code || '-',
            row?.service_description_english || "-",
            row?.quantity || 0,
            getFixedAmount(row?.unit_price) || 0,
            getFixedAmount(row?.gross_amt) || 0,
            getFixedAmount(row?.discount) || 0,
            getFixedAmount(row?.discount_amount) || 0,
            getFixedAmount(row?.vat) || 0,
            getFixedAmount(row?.patient_vat_amount + row?.ins_credit_vat_amount) || 0,
            getFixedAmount(row?.net_amount) || 0,
            row?.invoice_information?.created_by || '-'
          ]);
          return result;
        }, []);
        handleDownloadXLSX(
          [
            [
              "Date",
              "Patient Name",
              "Patient ID",
              "Nationality",
              "Doctor Name",
              "Branch",
              "Invoice NO.",
              "Service Code",
              "Service Desc.",
              "Quantity",
              "Unit Price",
              "Gross Price",
              "Discount (%)",
              "Discount Amount",
              "VAT (%)",
              "Vat Amount",
              "Net Amount",
              "Created By"
            ],
            ...(flattenedArray || [])
          ],
          "Discount Report"
        )
      }
    })
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => hanldeFilters(data))}
    >
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={3}
          size="small"
          options={reportBUList}
          disableCloseOnSelect={true}
          value={selectedBranches}
          onChange={(_, newValue) => {
            setSelectedBranches(newValue)
            dispatch(GetBuSpSubSpAndStaff(selectedBranches[0]?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                dispatch(
                  handleSpSubSpStaff({
                    check: 'sp',
                    newData: data[0],
                  })
                );
              });

          }}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label={t('branch')} placeholder={t('search')} />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('speciality')}
          disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || reportSpecialityList[0]?.speciality_name || ''}
          changehandler={(newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'sp',
                newData: newValue,
              })
            );
            dispatch(
              handleSpSubSpStaff({
                check: 'doc',
                newData: [],
              })
            );
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="type"
          label={t('Bill Type')}
          list={billType}
          getOptionLabel={(option) => option || ''}
          // changehandler={(newValue) => handlePaymentMode(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportDoctorList || []}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name || ''}
          value={selectedStaff}
          onChange={(_, newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'doc',
                newData: newValue,
              })
            );
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('practitioner')} placeholder={t('select_multiple')} />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          name="start_date"
          onChange={(newValue) => setValue('start_date', newValue)}
          control={control}
          rules={{
            required: false
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          name="end_date"
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
          control={control}
          rules={{
            required: false
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSubmitBtn marginLeft="0" text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            {t('discount_summary')}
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
        <DiscountRptTable
          tableData={discountReportList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <DiscountRptTableFooter calcInfo={discountReportList?.invoice_calculation_Info} />
      </Box>
    </>
  );
};

export default DiscountReport;

const Titles = [
  'Date',
  'Invoice No.',
  'Patient Name',
  'MRN',
  'Nationality',
  'Pract.',
  'Desc.',
  'Qty.',
  'Unit Price',
  'Gross Price',
  'Disc.(%)',
  'Disc. Amt',
  'VAT(%)',
  'VAT Amt',
  'Net Amt',
  'Created By',
];

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};

const billType = ["All", 'Cash', 'Credit', 'Insurance'];