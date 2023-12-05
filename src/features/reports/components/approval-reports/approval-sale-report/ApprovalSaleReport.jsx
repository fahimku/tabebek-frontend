import { Box, Grid, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { ExportApprovalSaleSummary, GetApprovalSaleReport, GetReportBUApi } from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import DropDown from '../../../../../components/ui/DropDown';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { useRef } from 'react';
import ApprovalSaleRptTable from './ApprovalSaleRptTable';

const ApprovalSaleReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { approvalSaleReportList, reportBUList } = useSelector((state) => state.ReportsSlice);
  // console.log(reportBUList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    start_point: 0,
    limit: rowsPerPage,
    patient_id: watch('patient_id'),
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);

    body.business_unit_id = watch('business_unit_id')?.id || null;
    body.patient_id = watch('patient_id');
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

    dispatch(GetApprovalSaleReport(body))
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

          const body = {
            business_unit_id: buId,
            start_point: 0,
            limit: 10,
            patient_id: '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetApprovalSaleReport(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    } else {
      setValue('business_unit_id', reportBUList[0]);
    }
  }, []);

  const hanldeFilters = () => {
    setRowsPerPage(10);
    fetchList();
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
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

  const downloadExcel = () => {
    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      start_point: 0,
      limit: rowsPerPage,
      patient_id: watch('patient_id'),
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };

    dispatch(ExportApprovalSaleSummary(body));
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
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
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
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3} lg={2}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Approval Sales Summary
          </HeadTitle>
          <Wrapper>
            <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <ApprovalSaleRptTable
          tableData={approvalSaleReportList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <PackageRptTableFooter calcInfo={approvalSaleReportList?.calculation_Info} /> */}
      </Box>
    </>
  );
};

export default ApprovalSaleReport;
