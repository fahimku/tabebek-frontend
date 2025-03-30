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
import { ClearFiltersTawuniyaReport, handleFiltersTawuniyaReport } from 'src/features/reports/config/ReportsSlice';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';

const TawuniyaReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
      performa_number: '',
      patient_id: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { tawniyaSummaryList, reportBUList, filtersTawuniya } = useSelector((state) => state.ReportsSlice);
  // console.log(reportBUList);

  const [show, setShow] = useState(false);

  const [showFilters, setShowFilters] = useState(true);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [clearPatientId, setClearPatientId] = useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(filtersTawuniya?.start_date),
    end_date: getDateFormate(filtersTawuniya?.end_date),
    performa_number: filtersTawuniya?.performa_number || '',
    patient_id: filtersTawuniya?.patient_id?.id || '',
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(filtersTawuniya?.start_date);
    body.end_date = getDateFormate(filtersTawuniya?.end_date);
    body.patient_id = filtersTawuniya?.patient_id?.id || '';
    body.performa_number = filtersTawuniya?.performa_number || '';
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
          setValue('business_unit_id', data[0] || null);
          const body = {
            business_unit_id: data[0]?.id,
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(filtersTawuniya?.start_date),
            end_date: getDateFormate(filtersTawuniya?.end_date),
            patient_id: filtersTawuniya?.patient_id?.id || '',
            performa_number: filtersTawuniya?.performa_number || '',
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

  const handlePatientChange = (newValue) => {
    dispatch(
      handleFiltersTawuniyaReport({
        check: 'changeValue',
        name: 'patient_id',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleFiltersTawuniyaReport({
        check: 'changeValue',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleFiltersTawuniyaReport({
        check: 'changeValue',
        name: 'end_date',
        value: newValue,
      })
    );
  };

  const handlePerformaNumber = (newValue) => {
    dispatch(
      handleFiltersTawuniyaReport({
        check: 'changeValue',
        name: 'performa_number',
        value: newValue,
      })
    );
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
    // put 0 where number is not available
    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      start_date: getDateFormate(filtersTawuniya?.start_date),
      end_date: getDateFormate(filtersTawuniya?.end_date),
      start_point: 0,
      limit: totalRows,
      patient_id: filtersTawuniya?.patient_id?.id || '',
      performa_number: filtersTawuniya?.performa_number || '',
    };

    dispatch(GetTawniyaSummary(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var firstDoc = (row) => (row?.practitioners?.length > 0 ? row?.practitioners[0] : null);
          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row, index) => {
              const currentPage = 1;
              const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
              const policyInfo = (row) => JSON.parse(row?.invoice_information?.policy_info);
              const insuranceInfo = (row) => JSON.parse(row?.invoice_information?.insurance_info);
              const diagnosisCodes = row?.global_diagnosis?.map((diagnosis) => diagnosis?.icd_code).filter(Boolean);
              const diagnosisCodeString = diagnosisCodes.join(', ') || '-';
              const descriptionCodes = row?.global_diagnosis
                ?.map((diagnosis) => diagnosis?.code_description)
                .filter(Boolean);
              const descriptionCodeString = descriptionCodes.join(', ') || '-';
              result.push([
                row?.provider_id || '-',
                row?.payer_id || '-',
                rowNumber || 0,
                row?.invoice_information?.member_id || '',
                row?.patient_information?.iqama_id_no || '-',
                insuranceInfo(row)?.policy_number || policyInfo(row)?.policy_number || '-',
                `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name ?? ''} ${row?.patient_information?.family_name || ''}`,
                row?.patient_information?.patient_mrn || '-',
                '',
                '',
                row?.patient_information?.date_of_birth
                  ? ageCalculator(row?.patient_information?.date_of_birth)?.age?.years
                  : '0',
                'Year' || '-',
                row?.patient_information?.gender || '-',
                row?.patient_information?.country_information?.name || '-',
                firstDoc(row)?.staff_information?.id || '-',
                firstDoc(row)?.staff_information?.name || '-',
                'SPECIALIST',
                '69',
                'NEW',
                new Date(row?.approval_information?.approval_date)?.toLocaleDateString(),
                'OUTPATIENT',
                '',
                row?.approval_information?.approval_number,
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
                '1' || '-',
                'Day',
                '36',
                '',
                '',
                '',
                '',
                '',
                '',
                diagnosisCodeString,
                descriptionCodeString,
                row?.performa_number || row?.invoice_number || row?.draft_number || 0,
                row?.service_code || '-',
                new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-',
                row?.service_description_english || '-',
                row?.unit_price,
                'N/A',
                row?.quantity || 0,
                '',
                getFixedAmount(row?.discount_amount) || 0,
                getFixedAmount(row?.deductible_co_insurance_amount) || '-',
                row?.vat,
                row?.vat,
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',

                // ""
              ]);
              return result;
            }, []);

          handleDownloadXLSX(
            [
              [
                'PROVIDERID',
                'PAYERID',
                'PROVCLAIMNO',
                'MEMBERID',
                'NATIONALID',
                'POLICYNO',
                'FULLNAME',
                'PATFILENO',
                'ACCCODE',
                'MEMBERDOB',
                'MEMBERAGE',
                'UNITAGE',
                'GENDER',
                'NATIONALITY',
                'PHYID',
                'PHYNAME',
                'PHYCATEGORY',
                'DEPTCODE',
                'VISITTYPE',
                'CLAIMDATE',
                'CLAIMTYPE',
                'ELIGREFNO',
                'APPREFNO',
                'ADMISSIONDATE',
                'DISCHARGEDATE',
                'LENGTHOFSTAY',
                'UNITOFSTAY',
                'ROOMNO',
                'BEDNO',
                'HEIGHT',
                'MAINSYMPTOM',
                'SIGNIFICANTSIGN',
                'OTHERCOND',
                'DURATIONOFILLNESS',
                'UNITOFILLNESSDURATION',
                'TEMPERATURE',
                'BLOODPRESSURE',
                'PULSE',
                'RESPIRATORYRATE',
                'WEIGH',
                'COMMREPORT',
                'RADIOLOGYREPORT',
                'DIAGNOSISCODE',
                'DIAGNOSISDESC',
                'INVOICENO',
                'SERVICECODE',
                'SERVICEDATE',
                'SERVICEDESC',
                'UNITSERVICEPRICE',
                'UNITSERVICETYPE',
                'QTY',
                'TOOTHNO',
                'TOTSERVICEDISC',
                'TOTSERVICEPATSHARE',
                'TOTSERVICENETVATRATE',
                'TOTSERVICEPATSHAREVATRATE',
                'LABTESTCODE',
                'LABDESC',
                'LABTESTDATE',
                'LABCOMPCODE',
                'LABCOMPDESC',
                'LABRESULT',
                'LABRESULTUNIT',
                'LABRESULTCOMMENT',
              ],
              ...(flattenedArray || []),
            ],
            'Tawniya Report'
          );
        }
      });
  };

  const handleRefresh = () => {
    setLoading(true);
    body.start_date = '';
    body.end_date = '';
    body.patient_id = '';
    body.performa_number = '';
    dispatch(handleFiltersTawuniyaReport({ check: 'replaceObj', value: body }));
    setClearPatientId(true);
    dispatch(GetTawniyaSummary(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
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
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <SearchPatientForFilter pObj={filtersTawuniya?.patient_id} onObjChange={handlePatientChange} />
      </Grid>
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          selected={filtersTawuniya?.start_date}
          onChange={(newValue) => handleStartDate(newValue)}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          name="end_date"
          label={t('end_date')}
          selected={filtersTawuniya?.end_date}
          onChange={(newValue) => handleEndDate(newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="performa_number"
          label={t('Perform Number')}
          type="number"
          inputValue={filtersTawuniya?.performa_number}
          placeholder="123456"
          changehandler={(newValue) => handlePerformaNumber(newValue)}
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
            <FilterGroupIcons
              isShow={showFilters}
              handleFilter={() => setShowFilters(!showFilters)}
              handleRefresh={handleRefresh}
            />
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
        {showFilters && filters}
        <TawuniyaRptTable
          tableData={tawniyaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          rowsPerPage={rowsPerPage}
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
