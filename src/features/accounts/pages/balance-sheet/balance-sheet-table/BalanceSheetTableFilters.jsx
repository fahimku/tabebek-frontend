import React, { useState } from 'react';
import DateFilterDropdown from './DateFilterDropdown';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleBalanceSheetFilters } from '../config/BalanceSheetSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import ComparisonFilterDropdown from './ComparisonFilterDropdown';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import moment from 'moment';
import { getReportDimentions } from '../config/BalanceSheetApi';

const Tags = (tagValue, getTagProps) =>
  tagValue?.slice(0, 1)?.map((option, index) => {
    return (
      <>
        <Chip {...getTagProps({ index })} label={option?.name} />
        {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
      </>
    );
  });

const CustomOptions = (props, option, { selected }) => {
  return (
    <li {...props}>
      <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
    </li>
  );
};
const InputField = (params) => <TextField focused {...params} label="Branch" placeholder="Choose" />;

const BalanceSheetTableFilters = ({ fetchList }) => {
  const dispatch = useDispatch();
  const { balanceSheetFilters, reportDimentionsList, reportCostCentersList } = useSelector(
    (state) => state.BalanceSheetSlice
  );
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handelBuOpen = () => {
    if (userData?.id || reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
  };

  const handleBuChange = (data) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'business_unit_id',
        value: data,
      })
    );
  };

  const handletype = (newValue) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'dimensions',
        value: [],
      })
    );
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'type',
        value: newValue,
      })
    );
    if (newValue) {
      dispatch(
        getReportDimentions({
          type: newValue,
        })
      );
    }
  };

  const handleDimentionsChange = (data) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'dimensions',
        value: data,
      })
    );
  };

  const handleCostCenterChange = (data) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'cost_center',
        value: data,
      })
    );
  };

  const handleDateChange = (date, type) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'DATE_FILTER',
        value: date,
        filterType: type || 'Custom',
      })
    );
  };

  const handleComparisonChange = (data) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'comparisonObj',
        value: data,
      })
    );
  };

  const handleFilter = () => {
    fetchList();
  };

  const Typecomp = ({}) => {
    const [search, setSearch] = useState(balanceSheetFilters?.type || '');
    return (
      <MuiAutoComplete
        name="type"
        label={t('Type')}
        list={typeList}
        getOptionLabel={(option) => option || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={balanceSheetFilters?.type}
        changehandler={(newValue) => handletype(newValue)}
      />
    );
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <Autocomplete
            multiple
            sx={buStyle}
            limitTags={1}
            size="small"
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            options={reportBUList || []}
            disableCloseOnSelect
            value={balanceSheetFilters?.business_unit_id}
            onChange={(_, data) => handleBuChange(data)}
            renderTags={Tags}
            onOpen={handelBuOpen}
            getOptionLabel={(option) => option?.name}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <Autocomplete
            multiple
            sx={buStyle}
            limitTags={1}
            size="small"
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            options={reportCostCentersList || []}
            disableCloseOnSelect
            value={balanceSheetFilters?.cost_center}
            onChange={(_, data) => handleCostCenterChange(data)}
            onOpen={handelBuOpen}
            getOptionLabel={(option) => option?.cost_center_name}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.slice(0, 1)?.map((option, index) => {
                return (
                  <>
                    <Chip {...getTagProps({ index })} label={option?.cost_center_name} />
                    {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                  </>
                );
              })
            }
            renderOption={(props, option, { selected }) => {
              return (
                <li {...props}>
                  <FormControlLabel
                    label={option?.cost_center_name}
                    control={<Checkbox size="sm" checked={selected} />}
                  />
                </li>
              );
            }}
            renderInput={(params) => <TextField focused {...params} label="Cost Center" placeholder="Choose" />}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <Typecomp />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <Autocomplete
            multiple
            sx={buStyle}
            limitTags={1}
            disabled={!balanceSheetFilters?.type}
            size="small"
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            options={reportDimentionsList || []}
            disableCloseOnSelect
            value={balanceSheetFilters?.dimensions}
            onChange={(_, data) => handleDimentionsChange(data)}
            onOpen={handelBuOpen}
            getOptionLabel={(option) => option?.name}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.slice(0, 1)?.map((option, index) => {
                return (
                  <>
                    <Chip {...getTagProps({ index })} label={option?.name} />
                    {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                  </>
                );
              })
            }
            renderOption={(props, option, { selected }) => {
              return (
                <li {...props}>
                  <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              );
            }}
            renderInput={(params) => <TextField focused {...params} label="Dimentions" placeholder="Choose" />}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <DateFilterDropdown
            selectedDate={balanceSheetFilters?.filter_date}
            selectedOption={balanceSheetFilters?.filter_date_date_type || 'today'}
            onDateChange={(date, type) => handleDateChange(date, type)}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <ComparisonFilterDropdown
            compObj={balanceSheetFilters?.comparisonObj}
            baseDate={balanceSheetFilters?.filter_date || moment()}
            onChange={(data) => handleComparisonChange(data)}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} onClick={() => handleFilter()} />
        </Grid>
      </Grid>
    </>
  );
};

export default BalanceSheetTableFilters;
const typeList = ['Employee', 'Department', 'Location', 'Project', 'Employee'];
const buStyle = {
  '&  .MuiAutocomplete-input': {
    // height: '1rem',
  },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '14px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
