import React from 'react';
import DateFilterDropdown from './DateFilterDropdown';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleProfitLossFilters } from '../config/ProfitAndLossSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import ComparisonFilterDropdown from './ComparisonFilterDropdown';
import moment from 'moment';
import ProfitLossTypeDimentions from './ProfitLossTypeDimentions';
import ProfitLossFoldUnfoldDropdown from './ProfitLossFoldUnfoldDropdown';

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

const ProfitLossTableFilters = ({ fetchList }) => {
  const dispatch = useDispatch();
  const { profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const { reportCostCentersList } = useSelector((state) => state.BalanceSheetSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handelBuOpen = () => {
    if (userData?.id || reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
  };

  const handleBuChange = (data) => {
    dispatch(
      handleProfitLossFilters({
        check: 'changeValue',
        name: 'business_unit_id',
        value: data,
      })
    );
  };

  const handleCostCenterChange = (data) => {
    dispatch(
      handleProfitLossFilters({
        check: 'changeValue',
        name: 'cost_center',
        value: data,
      })
    );
  };

  const handleDateChange = (type, date) => {
    dispatch(
      handleProfitLossFilters({
        check: 'DATE_FILTER',
        value: date,
        filterType: type || 'Custom',
      })
    );
    // if (type !== 'Custom') {
    //   const data = {
    //     ...profitLossFilters?.comparisonObj,
    //     cingDate: date,
    //   };
    //   dispatch(
    //     handleProfitLossFilters({
    //       check: 'changeValue',
    //       name: 'comparisonObj',
    //       value: data,
    //     })
    //   );
    // } else {
    //   const data = {
    //     comparison: 'none',
    //     amount: 0,
    //     cingDate: date,
    //   };
    //   dispatch(
    //     handleProfitLossFilters({
    //       check: 'changeValue',
    //       name: 'comparisonObj',
    //       value: data,
    //     })
    //   );
    // }
  };

  const handleComparisonChange = (data) => {
    dispatch(
      handleProfitLossFilters({
        check: 'changeValue',
        name: 'comparisonObj',
        value: data,
      })
    );
  };

  const handleFilter = () => {
    fetchList(profitLossFilters?.filterKeys?.includes('include_draft'));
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
            value={profitLossFilters?.business_unit_id}
            onChange={(_, data) => handleBuChange(data)}
            renderTags={Tags}
            onOpen={handelBuOpen}
            getOptionLabel={(option) => option?.name}
            renderOption={CustomOptions}
            renderInput={InputField}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <DateFilterDropdown
            selectedRange={profitLossFilters?.filter_date}
            selectedOption={profitLossFilters?.filter_date_date_type || 'today'}
            onRangeChange={(date, type) => handleDateChange(date, type)}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <ComparisonFilterDropdown
            compObj={profitLossFilters?.comparisonObj}
            selectedRange={profitLossFilters?.comparisonObj?.cingDate}
            onChange={(data) => handleComparisonChange(data)}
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
            value={profitLossFilters?.cost_center}
            onChange={(_, data) => handleCostCenterChange(data)}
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
          <ProfitLossTypeDimentions />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <ProfitLossFoldUnfoldDropdown fetchList={fetchList} />
        </Grid>

        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} onClick={() => handleFilter()} />
        </Grid>
      </Grid>
    </>
  );
};

export default ProfitLossTableFilters;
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
