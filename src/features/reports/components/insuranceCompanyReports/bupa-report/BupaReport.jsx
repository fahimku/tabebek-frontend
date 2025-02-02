import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { GetReportBUApi, GetBupaSummary } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getToday, getDateFormate, getFixedAmount } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import BupaRptTable from './BupaRptTable';
import { reportTableWrapper } from '../tawuniya-report/TawuniyaReport';
import InsuranceTableFooter from '../InsuranceTableFooter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { clearFiltersBupareport, handleFiltersBubaReport } from 'src/features/reports/config/ReportsSlice';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { id } from 'date-fns/locale';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
const BupaReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
      patient_id: "",
      performa_number:""
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { bupaSummaryList, reportBUList, filtersBupa } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);

  const [showFilters, setShowFilters] = useState(true);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [clearPatientId, setClearPatientId] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(filtersBupa?.start_date),
    end_date: getDateFormate(filtersBupa?.end_date),
    patient_id: watch("patient_id")?.id || "",
    performa_number: filtersBupa?.performa_number || ""
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(filtersBupa?.start_date);
    body.end_date = getDateFormate(filtersBupa?.end_date);
    body.patient_id = watch("patient_id")?.id || "";
    body.performa_number = filtersBupa?.performa_number || ""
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
            patient_id: watch("patient_id")?.id || "",
            performa_number:filtersBupa?.performa_number ||""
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

 const handleStartDate = (newValue) => {
         dispatch(
             handleFiltersBubaReport({
                 check: "changeValue",
                 name: "start_date",
                 value:newValue
             })
         )
     }
 
     const handleEndDate = newValue => {
         dispatch(
             handleFiltersBubaReport({
                 check: "changeValue",
                 name: "end_date",
                 value: newValue
             })
         )
     };
 
     const handlePerformaNumber = newValue => {
         dispatch(
             handleFiltersBubaReport({
                 check: "changeValue",
                 name: "performa_number",
                 value: newValue
             })
         )
     }
 
  const handlePatientChange = newValue => {
    dispatch(
      handleFiltersBubaReport({
        check: "changeValue",
        name: "patient_id",
        value: newValue
      })
    )
    }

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
    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      start_date: '',
      end_date: '',
      start_point: 0,
      limit: totalRows,
      patient_id: "",
      performa_number:""
    };
    dispatch(GetBupaSummary(body))
      .unwrap()
      .then(({ data }) => {
        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row, index) => {
            const policyInfo = (row) => {
              const info = row?.invoice_information?.policy_info;
              return info ? JSON.parse(info) : null;
            };
            const patientInfo = (row) => row?.patient_information;
            const specialityInfo = (row) => {
              const spInfo = JSON.parse(row?.invoice_information.speciality_info || null);
              return spInfo?.specialityName || '-';
            };

            const currentPage = 1;
            const rowNumber = (currentPage - 1) * rowsPerPage + index + 1;
            const formatDatePuba = (originalDate) => {
              const date = new Date(originalDate);
              const month = String(date.getMonth() + 1).padStart(2, '0');
              const day = String(date.getDate()).padStart(2, '0');
              const year = date.getFullYear();

              return `${month}/${day}/${year}`;
            };

            const patientVat = (row) => {
              let patientVatAmount = 0;
              if (row?.deductible_co_insurance_amount) {
                patientVatAmount = (row?.deductible_co_insurance_amount / 100) * row?.vat;
                return getFixedAmount(patientVatAmount || 0);
              }
            };

            const netVat = (row) => {
              const netPayloadAmount = row?.gross_amt - row?.discount_amount - row?.deductible_co_insurance_amount;
              const netVatAmount = (netPayloadAmount / 100) * row?.vat;

              return getFixedAmount(netVatAmount || 0);
            };

            const diagnosisCodes = row?.global_diagnosis?.map((diagnosis) => diagnosis?.icd_code).filter(Boolean);
            const diagnosisCodeString = diagnosisCodes.join(', ') || '-';

            result.push([
              rowNumber || 0,
              policyInfo(row)?.policy_number || '-',
              row?.patient_information?.patient_mrn || '-',
              `${patientInfo(row)?.first_name || ''} ${patientInfo(row)?.middle_name ?? ''} ${patientInfo(row)?.family_name || ''}`,
              row?.patient_information?.id,
              row?.patient_information?.country_information?.name,
              row?.performa_number,
              formatDatePuba(row?.invoice_date) || '-',
              row?.practitioners[0]?.staff_information?.name || '',
              specialityInfo(row) || '-',
              row?.approval_information?.approval_number || '-',
              row?.chief_complaints[0]?.chief_complaint || '',
              diagnosisCodeString,
              '',
              'OUTPATIENT',
              row?.service_code,
              row?.service_description_english || '-',
              '',
              formatDatePuba(row?.invoice_date),
              row?.quantity || 0,
              row?.gross_amt,
              row?.discount_amount,
              getFixedAmount(row?.gross_amt - row?.discount_amount) || 0,
              getFixedAmount(row?.deductible_co_insurance_amount) || 0,
              getFixedAmount(row?.gross_amt - row?.discount_amount - row?.deductible_co_insurance_amount) || 0,
              getFixedAmount(row?.vat) || 0,
              patientVat(row),
              netVat(row),
              '36',
              '',
              '',
              '',
              '',
              '',
              policyInfo(row)?.policy_holder_name || '',
              row?.unitofillnessduration || '',
              '',
              policyInfo(row)?.policy_number || '-',
              row?.pulse || '-',
              row?.respiratoryrate || '-',
              row?.weigh || '1',
              row?.commreport || '-',
              row?.radiologyreport || '-',
              row?.diagnosiscode || '-',
              row?.diagnosisdesc || '-',
              '',
              '',
              '',
              '',
              row?.unit_type || '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              '',
              row?.labdesc || '-',
              row?.labtestdate || '-',
              row?.global_diagnosis[0]?.type, //
              '', //
              '',
              '',
            ]);
            return result;
          }, []);

        handleDownloadXLSX(
          [
            [
              'Claim_Seq_No',
              'Membership_No',
              'Patient_File_No',
              'Patient_Name',
              'Patient_ID',
              'Nationality',
              'Invoice_No',
              'Invoice_Date',
              'DOCTOR_NAME',
              'SPECIALTY',
              'PREAUTH',
              'Clinical_Data',
              'ICD10_Code',
              'ICD10_Code1',
              'Claim_Type',
              'Service_Code',
              'Service_Description',
              'Tooth_No',
              'Service_date',
              'Qty',
              'Gross_Amount',
              'Discount',
              'Net_After_Discount',
              'Deductible',
              'Net_Payable_Amount',
              'VatPercentage',
              'PatientVatAmount',
              'NetVatAmount',
              'Temperature',
              'Respiratory_rate',
              'Blood_pressure',
              'Height',
              'Weight',
              'Pulse',
              'Policy_Name',
              'MediCode',
              'Notes',
              'Policy',
              'Refer_Ind',
              'Emr_Ind',
              'VatIndicator',
              'Idno',
              'EmergencyArrivalCode',
              'EmergencyStartDate',
              'EmergencyWaitingTime',
              'TriageDate',
              'AdmissionType',
              'DischargeDepositionsType',
              'EnconuterType',
              'CareType',
              'TriageCategoryType',
              'EmergencyDepositionType',
              'SCFHSNumber',
              'AttachmentLocation',
              'PBMDuration',
              'PBMTimes',
              'PBMUnit',
              'PBMPer',
              'PBMUnitType',
              'ServiceEventType',
              'ARDRG',
              'DiagnosisType',
              'DiagnosisDate',
              'OnsetConditionType',
              'ACHICode',
            ],
            ...(flattenedArray || []),
          ],
          'Bupa Reports'
        );
      });
  };

  const handleRefresh = () => {
    setLoading(true);
    dispatch(clearFiltersBupareport());
    body.start_date = '';
    body.end_date = '';
    body.performa_number = "";
    body.patient_id = "";
    dispatch(handleFiltersBubaReport({ check: "replaceObj", value: body }));
    setClearPatientId(true);
    dispatch(GetBupaSummary(body))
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
      novalidate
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
      <Grid item xs={12} md={3}>
        <SearchPatientForFilter
          pObj={filtersBupa?.patient_id}
          onObjChange={handlePatientChange}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <CustomDatePicker
          name="start_date"
          label={t("start_date")}
          selected={filtersBupa?.start_date}
          onChange={date => handleStartDate(date)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <CustomDatePicker
          name="end_date"
          label={t("end_date")}
          selected={filtersBupa?.end_date}
          onChange={date => handleEndDate(date)}

        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="performa_number"
          label={t("Perform Number")}
          inputValue={filtersBupa?.performa_number}
          placeholder="123456"
          changehandler={newValue => handlePerformaNumber(newValue)}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSubmitBtn text={t("filter")} />
      </Grid>
    </Grid>
  )   

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Bupa insurance Summary
          </HeadTitle>
          <Wrapper>
            <FilterGroupIcons
              isShow={showFilters}
              handleRefresh={handleRefresh}
              handleFilter={() => setShowFilters(!showFilters)}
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
        <BupaRptTable
          tableData={bupaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
          rowsPerPage={rowsPerPage}
        />
        <InsuranceTableFooter calcInfo={bupaSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default BupaReport;
