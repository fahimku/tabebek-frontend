import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  ExportApprovalSummary,
  GetApprovalSummary,
  GetReportBUApi,
  GetReportBUInsurance,
  GetReportMultiInsurancePolicy,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import { handleSelectedInsurance, handleSelectedPolicy } from '../../../config/ReportsSlice';
import DropDown from '../../../../../components/ui/DropDown';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import ApprovalRptTable from './ApprovalRptTable';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

const ApprovalReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      insuarnceIds: [],
      start_point: 0,
      limit: 10,
      patient_id: '',
      policy_ids: [],
      date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    approvalSummaryList,
    reportBUList,
    reportBUInsuranceList,
    reportMultiInsurancePolicyList,
    selectedInsurance,
    selectedPolicy,
  } = useSelector((state) => state.ReportsSlice);
  // console.log(reportBUList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    insuarnceIds: [],
    policy_ids: [],
    start_point: 0,
    limit: rowsPerPage,
    patient_id: watch('patient_id'),
    date: getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    var arr1 = [];
    var arr2 = [];
    selectedInsurance?.map((item) => {
      arr1.push(item?.id);
    });
    selectedPolicy?.map((item) => {
      arr2.push(item?.id);
    });

    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id || '';
    body.insuarnceIds = arr1 || [];
    body.policy_ids = arr2 || [];
    body.patient_id = watch('patient_id');
    body.date = getDateFormate(watch('date')) || '';

    dispatch(GetApprovalSummary(body))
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
          dispatch(GetReportBUInsurance(buId));
          dispatch(
            GetReportMultiInsurancePolicy({
              business_unit_id: buId,
              insuarnceIds: [],
            })
          );
          const body = {
            business_unit_id: buId,
            insuarnceIds: [],
            policy_ids: [],
            start_point: 0,
            limit: 10,
            patient_id: '',
            date: getDateFormate(getToday()),
          };
          dispatch(GetApprovalSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const hanldeFilters = () => {
    fetchList();
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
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

  const downloadExcel = () => {
    var arr1 = [];
    var arr2 = [];
    selectedInsurance?.map((item) => {
      arr1.push(item?.id);
    });
    selectedPolicy?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      insuarnceIds: arr1,
      policy_ids: arr2,
      start_point: 0,
      limit: rowsPerPage,
      patient_id: watch('patient_id'),
      date: getDateFormate(watch('date')),
    };

    dispatch(ExportApprovalSummary(body));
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
          changehandler={(newValue) => {
            dispatch(handleSelectedInsurance([]));
            dispatch(handleSelectedPolicy([]));
            dispatch(GetReportBUInsurance(newValue?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                var arr = [];
                data?.map((item) => {
                  arr.push(item?.id);
                });
                const policyBody = {
                  business_unit_id: newValue?.id,
                  insuarnceIds: arr,
                };
                dispatch(GetReportMultiInsurancePolicy(policyBody));
              });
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
          options={reportBUInsuranceList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={selectedInsurance}
          onChange={(_, newValue) => {
            dispatch(handleSelectedPolicy([]));
            dispatch(handleSelectedInsurance(newValue));
            var arr = [];
            newValue?.map((item) => {
              arr.push(item?.id);
            });
            const policyBody = {
              business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
              insuarnceIds: arr,
            };
            dispatch(GetReportMultiInsurancePolicy(policyBody));
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label="Insurance" placeholder="Select multiple.." />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportMultiInsurancePolicyList}
          disableCloseOnSelect={true}
          value={selectedPolicy}
          onChange={(_, newValue) => dispatch(handleSelectedPolicy(newValue))}
          isOptionEqualToValue={(option, value) =>
            `${option?.policy_holder_name}(${option?.policy_number})` ===
            `${value?.policy_holder_name}(${value?.policy_number})`
          }
          getOptionLabel={(option) => `${option?.policy_holder_name}(${option?.policy_number})` || ''}
          renderTags={(tagValue, getTagProps) =>
            tagValue
              ?.slice(0, 2)
              ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.policy_holder_name} />)
          }
          renderOption={(props, option, { inputValue, selected }) => {
            const matches = match(`${option?.policy_holder_name}(${option?.policy_number})`, inputValue, {
              insideWords: true,
            });
            const parts = parse(`${option?.policy_holder_name}(${option?.policy_number})`, matches);

            return (
              <li {...props} key={option?.id}>
                <div>
                  {' '}
                  <FormControlLabel
                    label={option.policy_holder_name}
                    control={<Checkbox size="sm" checked={selected} />}
                  />
                  {parts.map((part, index) => (
                    <span
                      key={index}
                      style={{
                        fontWeight: part.highlight ? 700 : 400,
                      }}
                    >
                      {part.text}
                    </span>
                  ))}
                </div>
              </li>
            );
          }}
          renderInput={(params) => <TextField focused {...params} label="Policy" placeholder="Select multiple.." />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="date"
          label={t('date')}
          isfuture={true}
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

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Approval Summary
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
        <ApprovalRptTable
          tableData={approvalSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <PackageRptTableFooter calcInfo={approvalSummaryList?.calculation_Info} /> */}
      </Box>
    </>
  );
};

export default ApprovalReport;

const Titles = [
  'Mrn',
  'patient name',
  'Insurance',
  'Policy Name',
  'Approval No.',
  'Invoice No.',
  'Service/Package',
  'approval date',
  'approval qty.',
  'consumed qty.',
  'last appointment date',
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
