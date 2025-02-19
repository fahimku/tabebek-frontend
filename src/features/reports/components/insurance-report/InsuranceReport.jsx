import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import * as XLSX from 'xlsx';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MoreVerticalIcon from '@mui/icons-material/MoreVert';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  // ExportInsuranceMainSummary,
  GetInsuranceReport,
  GetReportBUApi,
  GetReportBUInsurance,
} from '../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import InsuranceReportTable from './InsuranceReportTable';
import { multiDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import { reportTableWrapper } from '../insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const tArr1 = [
  'Claim_Seq_No',
  'Membership_No',
  'Patient_File_No',
  'Patient_Name',
  'Policy_No',
  'Patient_IdentifierType',
  'Patient_ID',
  'Patient_Class',
  'Patient_Gender',
  'Patient_DateofBirth',
  'Nationality',
  'Claim_Date',
  'Eposide_No',
  'Invoice_No',
  'Invoice_Date',
  'SCFHSNumber',
  'DOCTOR_NAME',
  'SPECIALTY',
  'Chief_Complaint',
  'Claim_Type',
  'Temperature',
  'Respiratory_rate',
  'HeartRhythmType',
  'DurationOfIllness',
  'OxygenSaturation',
  'Blood_pressure',
  'Height',
  'Weight',
  'Pulse',
  'Policy_Name',
  'Significant_Sign',
  'Clinical_Data',
  'Other_Condition',
  'Is_Newborn',
  'Newborn_MRN',
  'Visit_Type',
  'Emr_Ind',
  'AdmissionDate',
  'DischargeDate',
  'CareType',
  'TriageCategoryType',
  'EmergencyDepositionType',
  'Patient_Occupation',
  'Patient_Religion',
  'Patient_MaritalStatus',
  'TreatmentPlan',
  'PatientHistory',
  'PhysicalExamination',
  'HistoryOfPresentIllness',
  'TriageDate',
  'ServiceEventType',
  'CauseOfDeath',
  'EmergencyServiceStartDate',
  'EmergencyArrivalCode',
  'EmergencyDepartmentDisposition',
  'IntendedLengthOfStay',
  'EstimatedLengthOfStay',
];
const tArr2 = [
  'Claim_Seq_No',
  'Invoice_No',
  'Service_Code',
  'Attendance_Count',
  'Service_Description',
  'Tooth_No',
  'Service_date',
  'Qty',
  'Unit_Price',
  'Gross_Amount',
  'Discount',
  'Net_After_Discount',
  'Deductible',
  'Net_Payable_Amount',
  'VatPercentage',
  'PatientVatAmount',
  'NetVatAmount',
  'VatIndicator',
  'PREAUTH',
  'DaySupply',
  'PBMTimes',
  'PBMUnit',
  'PBMPer',
  'PBMUnitType',
  'ServiceType',
  'DiagnosisCode',
  'SelectionReason',
  'IsMaternity',
];
const tArr3 = ['Claim_Seq_No', 'Invoice_No', 'ICD10_Code', 'DiagnosisType', 'DiagnosisDate', 'ConditionOnset'];

const InsuranceReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      insurance_id: '',
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportBUInsuranceList, insuranceReportList } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: '',
    insurance_id: '',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || '';
    body.insurance_id = watch('insurance_id')?.id || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetInsuranceReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
    // setLoading(true);
    // const body = {
    //   business_unit_id: '',
    //   insurance_id: '',
    //   start_point: 0,
    //   limit: 10,
    //   start_date: getDateFormate(getToday()),
    //   end_date: getDateFormate(getToday()),
    // };
    // dispatch(GetInsuranceReport(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     setTotalRows(data?.total_rows);
    //     setLoading(false);
    //   });
  }, [rowsPerPage]);

  const handleBUOpen = () => {
    if (userData?.id && reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
  };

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
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = async () => {
    const body = {
      business_unit_id: watch('business_unit_id')?.id || '',
      insurance_id: watch('insurance_id')?.id || '',
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
      start_point:0,
      limit:totalRows
    };

    dispatch(GetInsuranceReport(body))
      .unwrap()
      .then(async ({ data }) => {
        const mainObj = data?.data;
        const fArr1 =
          mainObj?.length > 0 &&
          mainObj?.reduce((result, row, index) => {
            console.log({ row });
            var isInvIdSame = index !== 0 && mainObj[index]?.performa_number === mainObj[index - 1]?.performa_number;
            const seq = isInvIdSame ? index : index + 1;
            const policyInfo = JSON.parse(row?.invoice_information?.policy_info || null);
            const spInfo = JSON.parse(row?.invoice_information?.speciality_info || null);
            const pName = `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
            const pIdType =
              row?.id_type === 'Iqama'
                ? '1'
                : row?.id_type === 'NationalID' || row?.id_type === 'ID'
                  ? '3'
                  : row?.id_type === 'Passport Number'
                    ? '2'
                    : row?.id_type === 'Visa'
                      ? '4'
                      : '';
            const fEpisode = `${moment(new Date()).format('MM/DD/YYYY')}-${seq}`;
            const fInvDate = moment(row?.invoice_date).format('MM/DD/YYYY');
            const fDOB = moment(row?.date_of_birth).format('MM/DD/YYYY');
            const visitType =
              row?.visit_type === 'Standard'
                ? '1'
                : row?.visit_type === 'Followup'
                  ? '2'
                  : row?.visit_type === 'Referral'
                    ? '5'
                    : '';
            result.push([
              seq || '',
              row?.invoice_information?.member_id || '',
              row?.patient_mrn || '',
              pName || '',
              policyInfo?.policy_number || '',
              pIdType || '',
              row?.iqama_id_no || '',
              row?.invoice_information?.class_info || '',
              row?.gender === 'Female' ? 'F' : 'M' || '',
              fDOB || '',
              row?.country_name || '',
              fInvDate || '',
              fEpisode || '',
              row?.performa_number || '',
              fInvDate || '',
              row?.practitioners?.map(item => item?.license_no) || '',
              row?.invoice_information?.practitioner_info || '',
              spInfo?.specialityName || '',
              row?.chief_complaints[0]?.chief_complaint || '',
              'O' || '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              policyInfo?.policy_holder_name || '',
              '',
              '',
              '',
              '',
              '',
              visitType,
              '',
              '',
              '',
              '',
              '',
              '',
              row?.profession || '',
              row?.religion || '',
              row?.marital_status || '',
              row?.medicalHistory?.treatment_plan || '',
              row?.medicalHistory?.patient_history || '',
              row?.medicalHistory?.physical_examination || '',
              row?.medicalHistory?.present_illness || '',
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ]);

            return result;
          }, []);
        const fArr2 =
          mainObj?.length > 0 &&
          mainObj?.reduce((result, row, index) => {
            var isInvIdSame = index !== 0 && mainObj[index]?.performa_number === mainObj[index - 1]?.performa_number;
            const seq = isInvIdSame ? index : index + 1;
            const pVatAmt = (row?.deductible_co_insurance_amount / 100) * row?.vat;
            const fInvDate = moment(row?.invoice_date).format('MM/DD/YYYY');
            const netVatAmt = (row?.deductible_credit_insurance_amount / 100) * row?.vat;
            const discAmt = parseInt((row?.gross_amt / 100) * row?.discount);
            const netAfterDisc = row?.gross_amt - discAmt;
            result.push([
              seq || '',
              row?.performa_number || '',
              row?.service_code || '',
              row?.attendance_count || 0,
              row?.service_description_english || '',
              '',
              fInvDate || '',
              row?.quantity || '',
              row?.unit_price || 0,
              row?.gross_amt || 0,
              // `${row?.discount}%` || '',
              // discAmt || '',
              row?.discount || 0,
              netAfterDisc || 0,
              row?.deductible_co_insurance_amount || 0,
              row?.deductible_credit_insurance_amount || 0,
              row?.vat || '',
              pVatAmt || 0,
              netVatAmt || 0,
              '1',
              row?.approval_information?.approval_number || '',
              '',
              '',
              '',
              '',
              '',
              'Service Management',
              "",
              "",
              ""
            ]);

            return result;
          }, []);
        const fArr3 =
          mainObj?.length > 0 &&
          mainObj?.reduce((result, row, index) => {
            var isInvIdSame = index !== 0 && mainObj[index]?.performa_number === mainObj[index - 1]?.performa_number;
            const seq = isInvIdSame ? index : index + 1;
            result.push([seq || '', row?.performa_number || '', row?.global_diagnosis[0]?.icd_code || '', '1', '',""]);
            return result;
          }, []);

        // fArr1?.sort((a, b) => {
        //   const nameA = a[3].toUpperCase();
        //   const nameB = b[3].toUpperCase();
        //   if (nameA < nameB) return -1;
        //   if (nameA > nameB) return 1;
        //   return 0;
        // });

        const wb = XLSX.utils.book_new();

        // Convert arrays to worksheets
        const ws1 = XLSX.utils.aoa_to_sheet([tArr1, ...fArr1]);
        const ws2 = XLSX.utils.aoa_to_sheet([tArr2, ...fArr2]);
        const ws3 = XLSX.utils.aoa_to_sheet([tArr3, ...fArr3]);

        // Add worksheets to the workbook
        XLSX.utils.book_append_sheet(wb, ws1, 'Main');
        XLSX.utils.book_append_sheet(wb, ws2, 'Services');
        XLSX.utils.book_append_sheet(wb, ws3, 'Diagnosis');

        // Write the workbook to a file and trigger download
        XLSX.writeFile(wb, 'Insurance-Summary.xlsx');
      });
    body.start_date = 0;
    body.limit = 10;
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
      <Grid item xs={6} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => {
            dispatch(GetReportBUInsurance(newValue?.id));
          }}
          onOpen={() => handleBUOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiAutoComplete
          name="insurance_id"
          label={t('Insurance Company')}
          disableClearable={false}
          list={reportBUInsuranceList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          name="start_date"
          label={t('Start date')}
          selected={watch("start_date")}
          onChange={newValue => setValue("start_date",newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <CustomDatePicker
          name="end_date"
          label={t('End Date')}
          selected={watch("end_date")}
          onChange={newValue => setValue("end_date",newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn marginLeft="0px" text={t('filter')} disabled={!watch("business_unit_id") || !watch("insurance_id")} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Insurance Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVerticalIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        {filters}
        <Box sx={{ marginTop: '1.5rem' }}>
          <InsuranceReportTable
            tableData={insuranceReportList?.data}
            loading={loading}
            totalRows={totalRows}
            handlePerRowsChange={handlePerRowsChange}
            handlePageChange={handlePageChange}
          />
        </Box>
        {/* <CashTableFooter calcInfo={dailyCashSummaryList?.calculation_Info} /> */}
      </Box>
    </>
  );
};

export default InsuranceReport;
