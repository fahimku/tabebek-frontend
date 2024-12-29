import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { ExportInsuranceSummary, GetReportBUApi, GetTawniyaSummary } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate, ageCalculator, getFixedAmount } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import TawuniyaRptTable from './TawuniyaRptTable';
import InsuranceTableFooter from '../InsuranceTableFooter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleFiltersTawuniyaReport } from 'src/features/reports/config/ReportsSlice';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const TawuniyaReport = () => {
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
  const { tawniyaSummaryList, reportBUList, filtersTawuniya } = useSelector((state) => state.ReportsSlice);
  // console.log(reportBUList);

  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: 10,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(filtersTawuniya?.start_date),
    end_date: getDateFormate(filtersTawuniya?.end_date),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(filtersTawuniya?.start_date);
    body.end_date = getDateFormate(filtersTawuniya?.end_date);
    dispatch(GetTawniyaSummary(body))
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
            start_date: getDateFormate(filtersTawuniya?.start_date),
            end_date: getDateFormate(filtersTawuniya?.end_date),
          };
          dispatch(GetTawniyaSummary(body))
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
    dispatch(handleFiltersTawuniyaReport(args));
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

  const downloadExcel = async () => {
      const flattenedArray = tawniyaSummaryList?.data && tawniyaSummaryList?.data?.length > 0 && tawniyaSummaryList?.data?.reduce((result, row) => {
        const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);
  
        result.push([
          row?.provider_id || '-',
          row?.payer_id || '-',
          row?.invoice_information?.member_id || '-',
          row?.patient_information?.iqama_id_no || '-',
          policyInfo(row)?.policy_number || '-',
          `${row?.patient_information?.first_name || ''} ${row?.patient_information?.family_name || ''}`,
          row?.patient_information?.patient_mrn || '-',
          row?.patient_information?.date_of_birth
                    ? ageCalculator(row?.patient_information?.date_of_birth)?.age?.years
                    : '-',
          'Year' || '-',
          row?.patient_information?.gender || '-',//
          row?.patient_information?.country_information?.name || '-',//
          row?.practitioners[0]?.staff_information?.id || '-',//
          row?.practitioners[0]?.staff_information?.name || '-',//
          row?.phycategory || 'SPECIALIST',//
          row?.deptcode || '69',//
          row?.visitType || 'NEW',//
          new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',//
          row?.claim_type || 'OUTPATIENT',//
          row?.approval_information?.approval_number || '-',//
          row?.chief_complaints[0]?.chief_complaint || '-',//
          row?.durationofillness || '1',//
          row?.unitofillnessduration || 'DAY',// 
          row?.temperature || '36',//
          row?.global_diagnosis[0]?.icd_code || '-',//
          row?.global_diagnosis[0]?.code_description || '-',// 
          row?.performa_number || '-',//
          row?.service_code || '-',//
          new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',//
          row?.service_description_english || '-',//
          getFixedAmount(row?.unit_price) || '-',
          row?.service_diagnosis[0]?.diagnosis_type || 'N/A',
          row?.quantity || '-',
           getFixedAmount(row?.deductible_co_insurance_amount) || '-',
          getFixedAmount(row?.vat) || '-'
        ])
        return result;
      }, [])
      
      await handleDownloadXLSX(
        [
          [
            "PROVIDER ID",
            'PAYER ID',
            'MEMBER ID',
            'NATIONAL ID',
            "POLICY NO.",
            "FULL NAME",
            "PAT. FILE NO.",
            "MEMBER AGE",
            "UNIT AGE",
            "GENDER",
            "NATIONALITY",
            "PHY. ID",
            "PHY. NAME",
            "PHY. CATEGORY",
            "DEPT. CODE",
            "VISIT TYPE",
            'CLAIM DATE',
            "CLAIM TYPE",
            "APPREF NO.",
            "MAIN SYMPTOM",
            "DURATION OF ILLNESS",
            "UNIT OF ILLNESS DURATION",
            "TEMPERATURE",
            "DIAGNOSIS CODE",
            "DIAGNOSIS DESC",
            "INVOICE NO.",
            "SERVICE CODE",
            "SERVICE DATE",
            "SERVICE DESC",
            "UNIT SERVICE PRICE",
            "UNIT SERVICE TYPE",
            "QTY",
            "TOT. SERVICE PAT. SHARE",
            "TOT. SERVICE PAT. SHARE VAT RATE",
          ],
          ...(flattenedArray || [])
        ],
        "Tawniya Report"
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
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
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
          maxDate={filtersTawuniya?.end_date}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={filtersTawuniya?.end_date}
          selected={filtersTawuniya?.start_date}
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
          minDate={filtersTawuniya?.start_date}
          inputFormat="dd-MM-yyyy" 
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="end_date"
          label={t('end_date')}
          minDate={watch('start_point')}
          selected={filtersTawuniya?.end_date}
          onChange={newValue => {
            handleFilter({ check: "end_date", value: newValue })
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
            Tawuniya insurance Summary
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
        <TawuniyaRptTable
          tableData={tawniyaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
        <InsuranceTableFooter calcInfo={tawniyaSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default TawuniyaReport;

export const reportTableWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
};
