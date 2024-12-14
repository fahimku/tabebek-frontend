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
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import MuiPagination from 'src/components/form/MuiPagination';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import DiscountRptTable from './DiscountRptTable';
import DiscountRptTableFooter from './DiscountRptTableFooter';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const DiscountReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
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

  const body = {
    business_unit_id: watch('business_unit_id') || reportBUList[0]?.id,
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id || null,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || null,
    starff_ids: [],
    start_point: 0,
    patient_id: '',
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.speciality_id = watch('speciality_id')?.id || reportSpecialityList[0]?.id || null;
    body.sub_speciality_id = watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || null;
    body.starff_ids = arr;
    body.patient_id = watch('patient_id') || '';
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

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
                business_unit_id: buId,
                speciality_id: data[0]?.id || null,
                sub_speciality_id: data[0]?.sub_specialities[0]?.id || null,
                starff_ids: [],
                start_point: 0,
                limit: 10,
                patient_id: watch('patient_id') || '',
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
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
      business_unit_id: watch('business_unit_id') || reportBUList[0]?.id,
      speciality_id: watch('speciality_id') || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id') || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_point: 0,
      limit: 10,
      patient_id: watch('patient_id') || '',
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };

    dispatch(ExportDiscountSummary(body));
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
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            dispatch(GetBuSpSubSpAndStaff(newValue?.id))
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
          control={control}
          rules={{
            required: false,
          }}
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
          name="sub_speciality_id"
          label={t('sub_speciality')}
          disableClearable={true}
          list={reportSubSpecialityList || []}
          getOptionLabel={(option) => option?.name || reportSubSpecialityList[0]?.name || ''}
          changehandler={(newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'sub',
                newData: newValue,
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
          onChange={(newValue) => setValue('start_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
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
        <DiscountRptTableFooter calcInfo={discountReportList?.nvoice_calculation_Info} />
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
