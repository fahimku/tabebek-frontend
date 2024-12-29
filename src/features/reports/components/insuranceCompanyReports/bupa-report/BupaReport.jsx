import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {  GetReportBUApi, GetBupaSummary } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate, getFixedAmount } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import BupaRptTable from './BupaRptTable';
import { reportTableWrapper } from '../tawuniya-report/TawuniyaReport';
import InsuranceTableFooter from '../InsuranceTableFooter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import * as XLSX from "xlsx";
import { handleFiltersBubaReport } from 'src/features/reports/config/ReportsSlice';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
const BupaReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { bupaSummaryList, reportBUList, filtersBupa } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(filtersBupa?.start_date),
    end_date: getDateFormate(filtersBupa?.end_date),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(filtersBupa?.start_date);
    body.end_date = getDateFormate(filtersBupa?.end_date);
    dispatch(GetBupaSummary(body))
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
          setValue('business_unit_id', data[0]);
          const body = {
            business_unit_id: data[0]?.id,
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(filtersBupa?.start_date),
            end_date: getDateFormate(filtersBupa?.end_date),
          };
          dispatch(GetBupaSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const handleFilters = (data) => {
    fetchList();
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersBubaReport(args));
    };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    if (reportBUList?.length !== 0) fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    if (reportBUList?.length !== 0) fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel =async () => {
    const flattenedArray = bupaSummaryList?.data && bupaSummaryList?.data?.length > 0 && bupaSummaryList?.data?.reduce((result, row) => {
      const policyInfo = (row) => {
        const info = row?.invoice_information?.policy_info;
        return info ? JSON.parse(info) : null;
      };
      const patientInfo = (row) => row?.patient_information;
      const specialityInfo = (row) => {
        console.log(row)
        const info = row?.invoice_information?.insurance_info;
        return info ? JSON.parse(info) : null;
      };

      result.push([
        policyInfo(row)?.policy_number || '-',
        patientInfo(row)?.patient_mrn || '-',
        `${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.family_name || ''}`,
        patientInfo(row)?.iqama_id_no || '-',
        patientInfo(row)?.country_information?.name || '-',
        row?.performa_number || '-',
        getDateFormate(new Date(row?.invoice_date)) || '-',
        row?.practitioners[0]?.staff_information?.name || '-',
        specialityInfo(row)?.name || '-',
        row?.approval_information?.approval_number || '-',
        row?.chief_complaints[0]?.chief_complaint || '',
        row?.global_diagnosis[0]?.icd_code || '-',
        'O',
        row?.service_code || '-',
        row?.service_description_english || '',
        getDateFormate(new Date(row?.invoice_date)) || '-',
        row?.quantity || '-',
        getFixedAmount(row?.gross_amt) || '-',
        getFixedAmount(row?.discount_amount) || 0,
        getFixedAmount(row?.net_after_discount) || 0,
        getFixedAmount(row?.deductible_co_insurance_amount) || 0,
        getFixedAmount(row?.net_payable_amount) || 0,
        getFixedAmount(row?.vat) || '',
        getFixedAmount(row?.patient_vat_amount) || 0,
        getFixedAmount(row?.net_vat_amount) || 0,
        policyInfo(row)?.policy_holder_name || '',
        policyInfo(row)?.policy_number || '-',
        row?.weigh || '1'
      ])
      return result;
    }, [])
    
    await handleDownloadXLSX(
      [
        [
          "Membership No.",
          'Patient File No.',
          'Patient Name',
          'Patient ID',
          'Nationality',
          "Invoice No.",
          "Invoice Date",
          "Specialist / Doctor Name",
          "SPECIALTY",
          "PREAUTH",
          "Clinical Data",
          "ICD10 Code",
          "Claim Type",
          "Service Code",
          "Service Description",
          "Service Date",
          "Qty",
          "Gross Amount",
          "Discount",
          "Net After Discount",
          "Deductible",
          "Net Payable Amount",
          "Vat Percentage",
          "Patient Vat Amount",
          "Net Vat Amount",
          "Policy Name",
          "Policy",
          "Vat Indicator"
        ],
        ...(flattenedArray || [])
      ],
      "Bupa Reports"
    )

  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      marginBottom={2}
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        {/* <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          selected={filtersBupa?.start_date}
          onChange={newValue => {
            handleFilter({check:"start_date",value:newValue})
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        {/* <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          selected={filtersBupa?.end_date}
          onChange={newValue => {
            handleFilter({check:"end_date",value:newValue})
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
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
            Bupa insurance Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        {filters}
        <BupaRptTable
          tableData={bupaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
        <InsuranceTableFooter calcInfo={bupaSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default BupaReport;
