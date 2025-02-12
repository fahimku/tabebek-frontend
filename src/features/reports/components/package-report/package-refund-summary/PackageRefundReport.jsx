import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getToday } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import PackageRefundReportTable from './PackageRefundReportTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetReportBUApi, GetDoctorsBUApi, GetPackageRefundSummary } from '../../../config/ReportsApi';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import moment from 'moment';
import { handleFilterPackageRefundReport } from 'src/features/reports/config/ReportsSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PackageRefundReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit } = useForm({
    defaultValues: {
      search: '',
      business_unit_id: '',
      order_number: '',
      receipt_number: '',
      staff_id: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, pkgRefundSummaryList, filterPackageRefundReport } = useSelector((state) => state.ReportsSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const [show, setShow] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    const obj = {
      ...body,
      business_unit_id: filterPackageRefundReport?.business_unit_id || '',
      patient_id: filterPackageRefundReport?.patient_id || '',
      staff_id: filterPackageRefundReport?.staff_id || '',
      start_date: filterPackageRefundReport?.start_date || '',
      end_date: filterPackageRefundReport?.end_date || '',
      order_number: filterPackageRefundReport?.order_number || '',
      receipt_number: filterPackageRefundReport?.receipt_number || '',
    };
    dispatch(GetPackageRefundSummary(obj))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (doctors?.length === 0) {
      dispatch(GetDoctorsBUApi(logedinBusinessunitList[0]?.id))
        .unwrap()
        .then(({ data }) => {
          setDoctors(data?.data || []);
        });
    }

    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          const obj = {
            search: filterPackageRefundReport?.search || '',
            business_unit_id: filterPackageRefundReport?.business_unit_id || '',
            staff_id: filterPackageRefundReport?.staff_id || '',
            start_point: 0,
            limit: 10,
            patient_id: filterPackageRefundReport?.patient_id || '',
            start_date: filterPackageRefundReport?.start_date || '',
            end_date: filterPackageRefundReport?.end_date || '',
            order_number: filterPackageRefundReport?.order_number || '',
            receipt_number: filterPackageRefundReport?.receipt_number || '',
          };

          dispatch(GetPackageRefundSummary(obj))
            .unwrap()
            .then(({ data }) => {
              setRowsPerPage(10);
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, [dispatch]);

  const handleFilter = (args) => {
    dispatch(handleFilterPackageRefundReport(args));
  };

  const handleBUId = (newValue) => {
    handleFilter({ check: 'business_unit_id', value: newValue });
  };

  const handleStaffId = (newValue) => {
    handleFilter({ check: 'staff_id', value: newValue });
  };

  const handlePatientName = (newValue) => {
    handleFilter({ check: 'patient_id', value: newValue });
  };

  const handleOrderNumber = (newValue) => {
    handleFilter({ check: 'order_number', value: newValue });
  };

  const handleStartDate = (newValue) => {
    handleFilter({ check: 'start_date', value: newValue });
  };

  const handleEndDate = (newValue) => {
    handleFilter({ check: 'end_date', value: newValue });
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const handleFilters = () => {
    setRowsPerPage(10);
    fetchList();
  };

  const downloadExcel = async () => {
    const obj = {
      ...body,
      business_unit_id: filterPackageRefundReport?.business_unit_id || '',
      patient_id: filterPackageRefundReport?.patient_id || '',
      staff_id: filterPackageRefundReport?.staff_id || '',
      start_date: filterPackageRefundReport?.start_date || '',
      end_date: filterPackageRefundReport?.end_date || '',
      order_number: filterPackageRefundReport?.order_number || '',
      receipt_number: filterPackageRefundReport?.receipt_number || '',
    };
    dispatch(GetPackageRefundSummary(obj))
      .unwrap()
      .then(async ({ data }) => {
        const newArr =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            result.push([
              row?.patient_mrn || '',
              `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
              row?.practitioners?.map((i) => i?.name)?.toString(),
              row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '',
              row?.services?.map((i) => i?.english_description)?.toString() || '-',
              row?.grand_total,
              row?.quantity,
              row?.consumed_qty,
              row?.receipt_number,
              row?.receipt_amount,
              row?.status || '-',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'MRN',
              'Patient',
              'Practitioner',
              'Package Date',
              'Package Name',
              'Package Amount',
              'Total Session',
              'Consumed',
              'Receipt No.',
              'Refunded Amount',
              'Status',
            ],
            ...(newArr || []),
          ],
          'PackageRefundReport'
        );
      });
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
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={reportBUList}
          value={filterPackageRefundReport?.business_unit_id}
          onChange={(_, newValue) => handleBUId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('branch')} placeholder={t('choose')} />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={doctors}
          value={filterPackageRefundReport?.staff_id}
          onChange={(_, newValue) => handleStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('practitioner')} placeholder={t('choose')} />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('order_number')}
          placeholder="123456"
          inputValue={filterPackageRefundReport?.order_number}
          changehandler={(newValue) => handleOrderNumber(newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={filterPackageRefundReport?.start_date}
          onChange={(date) => handleStartDate(date)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={filterPackageRefundReport?.end_date}
          onChange={(date) => handleEndDate(date)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            {t('package_refund_summary')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
          </Wrapper>
        </TitleWrapper>
        <Box mb={2}>{filters}</Box>
        <PackageRefundReportTable
          tableData={pkgRefundSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
      {/* menu */}
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default PackageRefundReport;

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
