import { Box, Grid, IconButton, MenuItem } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { reportTableWrapper } from '../tawuniya-report/TawuniyaReport'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import GoBack from 'src/components/ui/GoBack'
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons'

import DropDown from 'src/components/ui/DropDown'
import { MoreVert } from '@mui/icons-material'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { useForm } from 'react-hook-form'
import { ageCalculator, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper'
import { useSelector } from 'react-redux'
import { GetAlEtihadSummary, GetReportBUApi } from 'src/features/reports/config/ReportsApi'
import { t } from 'i18next'
import { useDispatch } from 'react-redux'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import {  handleFiltersAlEtihadReport } from 'src/features/reports/config/ReportsSlice'
import AlEtihadRptTable from './AlEtihadRptTable'
import InsuranceTableFooter from '../InsuranceTableFooter'
import MuiTextField from 'src/components/form/MuiTextField'
import { handleDownloadXLSX } from 'src/utils/fileFunctions'
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient'
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter'

const AlEtihadReport = () => {
    const dispatch = useDispatch();
    const { handleSubmit , control, watch,setValue} = useForm({
        defaultValues: {
            business_unit_id: null,
            patient_id: '',
            performa_number: "",
            start_point: 0,
            limit: 10,
            start_date: getToday(),
            end_date: getToday()
        }
    })

      const { userData } = useSelector((state) => state.AuthSlice);
    const { reportBUList, aletihadSummaryList, filtersAlEtihad } = useSelector((state) => state.ReportsSlice);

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
        patient_id:watch("patient_id")?.id || "",
        start_date: getDateFormate(filtersAlEtihad?.start_date),
        performa_number: filtersAlEtihad?.performa_number,
        end_date: getDateFormate(filtersAlEtihad?.end_date),
      };
    
    const fetchList = () => {
        setLoading(true);
        body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
        body.patient_id = watch("patient_id")?.id || "";
        body.start_date = getDateFormate(filtersAlEtihad?.start_date);
        body.end_date = getDateFormate(filtersAlEtihad?.end_date);
        body.performa_number = filtersAlEtihad?.performa_number;
        dispatch(GetAlEtihadSummary(body))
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
                patient_id:watch("patient_id")?.id ||"",
                start_date: getDateFormate(filtersAlEtihad?.start_date),
                  end_date: getDateFormate(filtersAlEtihad?.end_date),
                performa_number:filtersAlEtihad?.performa_number
                };
                fetchList(body)
            });
        }
     }, []);
    
    const handleFilters = (data) => {
        fetchList();
    };

    const handleFilter = (args) => {
        dispatch(handleFiltersAlEtihadReport(args));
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

    const handleStartDate = (newValue) => {
        dispatch(
            handleFiltersAlEtihadReport({
                check: "changeValue",
                name: "start_date",
                value:newValue
            })
        )
    }

    const handleEndDate = newValue => {
        dispatch(
            handleFiltersAlEtihadReport({
                check: "changeValue",
                name: "end_date",
                value: newValue
            })
        )
    };

    const handlePerformaNumber = newValue => {
        dispatch(
            handleFiltersAlEtihadReport({
                check: "changeValue",
                name: "performa_number",
                value: newValue
            })
        )
    }

  const handlePatientChange = newValue => {
    dispatch(
      handleFiltersAlEtihadReport({
        check: "changeValue",
        name: "patient_id",
        value: newValue
      })
    )
    }

    const downloadExcel = async () => {
        // put 0 where number is not available
        const body = {
          business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
          start_date: '',
          end_date: '',
            start_point: 0,
            patient_id: '',
          performa_number:"",
          limit: totalRows,
        };
        setValue("patient_id", "");
        dispatch(GetAlEtihadSummary(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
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
                    row?.performa_number || '-',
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
                    row?.practitioners[0]?.staff_information?.id || '-',
                    row?.invoice_information?.practitioner_info || '-',
                    'SPECIALIST',
                    '69',
                    'NEW',
                    row?.approval_information?.approval_date,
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
                    row?.service_diagnosis[0]?.icd_code,
                    row?.approval_information?.approval_date,
                    row?.service_description_english || '-',
                    row?.unit_price,
                    'N/A',
                    row?.quantity || 0,
                    '',
                    getFixedAmount(row?.discount_amount) || 0,
                    getFixedAmount(row?.deductible_co_insurance_amount) || 0,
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
                    'PERFORMANO',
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
                'Al Etihad Report'
              );
            }
          });
      };

    const handleRefresh = () => {
        setLoading(true);
        body.start_date = "";
        body.end_date = "";
        body.performa_number = "";
        body.patient_id = '';
        dispatch(handleFiltersAlEtihadReport({ check: "replaceObj", value: body }))
        setClearPatientId(true);
        dispatch(GetAlEtihadSummary(body)).unwrap().then(({ data }) => {
          if(data?.success) {
            setLoading(false);
          }
        })
      }
    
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
                pObj={filtersAlEtihad?.patient_id}
                onObjChange={handlePatientChange}
            />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="start_date"
                    label={t("start_date")}
                    selected={filtersAlEtihad?.start_date}
                    onChange={date =>handleStartDate(date)}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="end_date"
                    label={t("end_date")}
                    selected={filtersAlEtihad?.end_date}
                    onChange={date => handleEndDate(date)}
                    
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiTextField
                    name="performa_number"
                    label={t("Perform Number")}
                    inputValue={filtersAlEtihad?.performa_number}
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
                      Al Etihad insurance Summary
                  </HeadTitle>
                  <Wrapper>
                      <FilterGroupIcons isShow={showFilters} handleFilter={() => setShowFilters(!showFilters)} handleRefresh={handleRefresh} />
                      <IconButton onClick={(event) => setShow(event.currentTarget)}>
                          <MoreVert />
                      </IconButton>
                      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                          <MenuItem>Export as pdf</MenuItem>
                          <MenuItem onClick={downloadExcel}>Export as excel</MenuItem>
                      </DropDown>
                  </Wrapper>
              </TitleWrapper>      
              {showFilters && filters}
              <AlEtihadRptTable
                  tableDate={aletihadSummaryList?.data}
                  loading={loading}
                  totalRows={totalRows}
                  handlePerRowsChange={handlePerRowsChange}
                  handlePageChange={handlePageChange}
                  fetchList={fetchList}
                  rowsPerPage={rowsPerPage}
              /> 
              <InsuranceTableFooter calcInfo={aletihadSummaryList?.calculation_Info} />
        </Box>
      </>
  )
}

export default AlEtihadReport