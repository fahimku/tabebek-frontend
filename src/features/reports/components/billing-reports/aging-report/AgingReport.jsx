import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getFixedAmount, getToday } from 'src/constants/helper';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import GoBack from 'src/components/ui/GoBack';
import DropDown from 'src/components/ui/DropDown';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { ExportAgingSummary, GetAgingSummary, GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AgingTable from './AgingTable';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { toast } from 'react-toastify';
import AgingRptFooter from './AgingRptFooter';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const AgingReport = () => {
  const dispatch = useDispatch();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      date: getToday(),
      patient_id: '',
      intervalDay: 30,
      throughPastDue: 90,
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { agingSummaryList, reportBUList } = useSelector((state) => state.ReportsSlice);
  // console.log(agingSummaryList);

  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [titles, setTitles] = useState([]);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    start_point: 0,
    limit: 10,
    patient_id: '',
    date_filter: null,
  };

  const agingCalc = () => {
    const value1 = Number(watch('intervalDay'));
    const value2 = Number(watch('throughPastDue'));

    let arr = [];
    let newValue = value1;
    let titleArr = ['MRN', 'Customer/Patient Name'];
    let today = new Date(new Date().setDate(new Date(watch('date')).getDate() + 1));
    let firstDate;
    let priorDate;

    for (let i = 1; i <= value2 + 1; i += value1) {
      firstDate = new Date(new Date().setDate(today.getDate() - i));
      priorDate = new Date(new Date().setDate(today.getDate() - newValue));
      if (i > value2) {
        titleArr?.push(`>${value2}`);
        arr.push({
          title: `>${value2}`,
          start_date: '01/01/1970',
          end_date: firstDate.toLocaleDateString(),
        });
      } else {
        titleArr?.push(`${i}-${newValue}`);
        arr.push({
          title: `${i}-${newValue}`,
          start_date: priorDate.toLocaleDateString(),
          end_date: firstDate.toLocaleDateString(),
        });
      }
      newValue += value1;
    }
    titleArr?.push('Total');
    setTitles(titleArr);
    return arr;
  };

  useEffect(() => {
    setLoading(true);
    dispatch(GetReportBUApi(userData?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        const arr = agingCalc();
        body.patient_id = watch('patient_id') || '';
        body.business_unit_id = data[0]?.id;
        body.date_filter = arr;
        dispatch(GetAgingSummary(body))
          .unwrap()
          .then(({ data }) => {
            setLoading(false);
          });
      });
  }, []);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const handleFilters = () => {
    body.start_point = 0;
    body.limit = 10;
    const value1 = Number(watch('intervalDay'));
    const value2 = Number(watch('throughPastDue'));

    if (value2 > value1) {
      setLoading(true);
      const arr = agingCalc();

      body.date_filter = arr;
      body.patient_id = watch('patient_id') || '';
      dispatch(GetAgingSummary(body))
        .unwrap()
        .then(({ data }) => {
          setLoading(false);
        });
    } else {
      toast.warn('Interval should be Less than past due days');
    }
  };

  const downloadExcel = () => {
    const arr = agingCalc();
    body.date_filter = arr;

    dispatch(GetAgingSummary(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          let total_1_30 = 0;
          let total_31_60 = 0;
          let total_61_90 = 0;
          let total_over_90 = 0;
          let grandTotal = 0;

          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row) => {
              // Extract values
              const age_1_30 = getFixedAmount(row?.ageign_data?.[0]) || 0;
              const age_31_60 = getFixedAmount(row?.ageign_data?.[1]) || 0;
              const age_61_90 = getFixedAmount(row?.ageign_data?.[2]) || 0;
              const age_over_90 = getFixedAmount(row?.ageign_data?.[3]) || 0;
              const total = getFixedAmount(row?.total) || 0;

              // Accumulate totals
              total_1_30 += age_1_30;
              total_31_60 += age_31_60;
              total_61_90 += age_61_90;
              total_over_90 += age_over_90;
              grandTotal += total;

              // Push row into result
              result.push([
                `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.patient_name || ''}` || '-',
                `${row?.patient_information?.iqama_id_no || ''}`,
                `${row?.patient_information?.country_information?.name || ''}`,
                age_1_30,
                age_31_60,
                age_61_90,
                age_over_90,
                total
              ]);

              return result;
            }, []);

          flattenedArray.push([]);

          flattenedArray.push([
            "",
            "",
            "Total",
            total_1_30,
            total_31_60,
            total_61_90,
            total_over_90,
            grandTotal
          ]);

          // Call function to download Excel
          handleDownloadXLSX(
            [
              [
                "Patient Name",
                "Patient ID",
                "Nationality",
                "1-30",
                "31-60",
                "61-90",
                ">90",
                "Total"
              ],
              ...(flattenedArray || [])
            ],
            "Aging Summary Report"
          );
        }
      });
  };


  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={6} md={2}>
        <CustomDatePicker
          label={t('date')}
          selected={watch('date')}
          onChange={(newValue) => setValue('date', newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiTextField
          name="intervalDay"
          label={t('interval_days')}
          type="number"
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiTextField
          name="throughPastDue"
          label={t('through_days_past_due')}
          type="number"
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" type="button" onClick={() => handleFilters()} />
      </Grid>
    </Grid>
  );
  // console.log(titles);

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            {t('aging_summary')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <Box mb={2}>{filters}</Box>
        <AgingTable tableData={agingSummaryList?.data} titles={titles} loading={loading} />
        <AgingRptFooter tableData={agingSummaryList?.data} titles={titles} />
      </Box>
    </>
  );
};

export default AgingReport;

export const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '24px',
};
