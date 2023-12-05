import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  GetPractionerSaleReport,
  ExportPractitionerSaleSummary,
} from '../../../config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate, getFixedAmount } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import { handleSpSubSpStaff } from '../../../config/ReportsSlice';
import PractitionerSaleRptTable from './PractitionerSaleRptTable';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import PractitionerSaleTableFooter from './PractitionerSaleTableFooter';

const PractitionerSaleReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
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
    practionerSaleReportList,
  } = useSelector((state) => state.ReportsSlice);
  // console.log(practionerSaleReportList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || null,
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
    starff_ids: [],
    start_date: getDateFormate(getToday()),
    end_date: getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    body.business_unit_id = watch('business_unit_id')?.id || null;
    body.speciality_id = watch('speciality_id')?.id || reportSpecialityList[0]?.id;
    body.sub_speciality_id = watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id;
    body.starff_ids = arr;
    body.rowsPerPage = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

    dispatch(GetPractionerSaleReport(body))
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
    if ((userData?.id && reportBUList?.length === 0) || reportSpecialityList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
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
                speciality_id: data[0]?.id,
                sub_speciality_id: data[0]?.sub_specialities[0]?.id,
                starff_ids: [],
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
              };
              dispatch(GetPractionerSaleReport(body));
            });
        });
    } else {
      setValue('business_unit_id', reportBUList[0]);
    }
  }, []);

  const handleFilters = (data) => {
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

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('branch') || reportBUList[0]?.id,
      speciality_id: watch('speciality_id') || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id') || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };

    dispatch(ExportPractitionerSaleSummary(body));
    setShow(null);
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="branch"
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
      <Grid item xs={12} md={3}>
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
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="sub_speciality_id"
          label={t('sub speciality')}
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
      <Grid item xs={12} md={3}>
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
            <TextField focused {...params} label="practitioner" placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={6} md={3}>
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
      <Grid item xs={6} md={3}>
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
      <Grid item xs={12} md={3}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );
  //  const calculateSum = (array, property) => {
  //   const total = array?.reduce((accumulator, object) => {
  //     return accumulator + getFixedAmount(Number(object[property] || 0));
  //   }, 0);

  //   return getFixedAmount(total);
  // };

  // const calCluFunc = ()=>{
  //   var calcArr =[];
  //   practionerSaleReportList?.data?.map(item=>{

  //   })
  // }

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Practitioner Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>

            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <PractitionerSaleRptTable
          tableData={practionerSaleReportList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <PractitionerSaleTableFooter calcInfo={practionerSaleReportList?.data} />
      </Box>
    </>
  );
};

export default PractitionerSaleReport;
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

{
  /* <Grid item xs={12}>
{practionerSaleReportList?.data?.length !== 0 ? (
  <>
    <MuiTable headlist={headTitles}>
      {practionerSaleReportList?.data?.map((item) => (
        <TableRow key={item?.id}>
          <TableCell>{item?.doctor_name}</TableCell>
          <TableCell>{item?.speciality}</TableCell>
          <TableCell>{item?.new_patient}</TableCell>
          <TableCell>{item?.old_patient}</TableCell>
          <TableCell>{item?.total_patient}</TableCell>
          <TableCell>{getFixedAmount(item?.cash_sale)}</TableCell>
          <TableCell>{getFixedAmount(item?.credit_sale)}</TableCell>
          <TableCell>{getFixedAmount(item?.insurance_sale)}</TableCell>
          <TableCell>{getFixedAmount(item?.net_sale)}</TableCell>
          <TableCell>{getFixedAmount(item?.vat_amount)}</TableCell>
          <TableCell>{getFixedAmount(item?.vat_exemption)}</TableCell>
          <TableCell>{getFixedAmount(item?.net_vat)}</TableCell>
        </TableRow>
      ))}
      <TableRow>
        <TableCell colSpan={2} align="center">
          Total:
        </TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'new_patient')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'old_patient')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'total_patient')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'cash_sale')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'credit_sale')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'insurance_sale')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'net_sale')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'vat_amount')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'vat_exemption')}</TableCell>
        <TableCell>{calculateSum(practionerSaleReportList?.data, 'net_vat')}</TableCell>
      </TableRow>
    </MuiTable>
  </>
) : (
  <NoData value={t('summary')} />
)}
</Grid> */
}
