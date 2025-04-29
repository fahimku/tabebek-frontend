import React from 'react';
import { t } from 'i18next';
import Grid from '@mui/material/Grid';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';

const JournalEntryFilters = ({ control, watch, setValue }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  return (
    <>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <MuiAutoComplete
          label="Branch"
          name="business_unit_id"
          placeholder="Choose"
          //   disabled={disabled || false}
          disableClearable={true}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          list={logedinBusinessunitList || []}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <MuiTextField
          name="draft_number"
          label={t('Draft No.')}
          placeholder="123456"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <MuiTextField
          name="entry_number"
          label={t('Entry No.')}
          placeholder="123456"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <MuiAutoComplete
          label={t('Status')}
          name="entry_status"
          placeholder="Choose"
          disableClearable={true}
          isOptionEqualToValue={(option, value) => option === value}
          list={StatusList || []}
          getOptionLabel={(option) => option || StatusList[0]}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          onChange={(date) => setValue('start_date', date)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <CustomDatePicker
          label={t('end_date')}
          selected={watch('end_date')}
          onChange={(date) => setValue('end_date', date)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3}>
        <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} />
      </Grid>
    </>
  );
};

export default JournalEntryFilters;
const StatusList = ['All', 'Draft', 'Approved'];
