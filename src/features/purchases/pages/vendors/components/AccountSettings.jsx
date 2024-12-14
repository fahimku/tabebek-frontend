import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAccountSettingType,
  getChartAccountsDropdown,
  addUpdateAccountSetting,
} from 'src/features/accounts/config/AccountsApi';
import { useFieldArray } from 'react-hook-form';

import { Grid } from '@mui/material';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const AccountSettings = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { accountSettingsTypes, chartAccountsDropdown } = useSelector((state) => state.AccountsSlice);
  const userID = '106'; // Replace with dynamic value as needed

  const { fields, append, replace } = useFieldArray({
    control,
    name: 'account_setting',
  });

  useEffect(() => {
    if (watch('account_setting').length === 0) {
      if (accountSettingsTypes.length > 0) {
        const initialSettings = accountSettingsTypes.map((type) => ({
          type_id: type,
          account_id: type?.account_information || '',
        }));
        replace(initialSettings); // Populate field array
      }
    }
  }, [accountSettingsTypes, replace]);

  return (
    <>
      <Grid container spacing={3}>
        {fields.map((field, index) => {
          return (
            <Grid key={field.id} item xs={12} md={4}>
              <MuiAutoComplete
                {...field}
                name={`account_setting[${index}].account_id`}
                label={accountSettingsTypes[index]?.keyword || 'Select Account'}
                loading={!chartAccountsDropdown}
                list={chartAccountsDropdown || []}
                getOptionLabel={(option) =>
                  `${option?.account_code ? option?.account_code + ' - ' : ''}  ${option?.english_name || ''}`
                }
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={chartAccountsDropdown.find((acc) => acc.id === field.value) || ''}
                changehandler={(newValue) => setValue(`account_setting[${index}].account_id`, newValue || '')}
                control={control}
                disableClearable={true}
              />
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default AccountSettings;

{
  /* <Autocomplete
              {...field}
              size="small"
              value={chartAccountsDropdown.find((acc) => acc.id === field.value) || null}
              onChange={(_, newValue) => setValue(`account_setting[${index}].account_id`, newValue?.id || '')}
              options={chartAccountsDropdown || []}
              loading={!chartAccountsDropdown}
              getOptionLabel={(option) => `${option?.account_code} - ${option?.english_name}`}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={accountSettingsTypes[index]?.keyword || 'Select Account'}
                  variant="outlined"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  error={!!errors?.account_setting?.[index]?.account_id}
                  helperText={errors?.account_setting?.[index]?.account_id?.message}
                />
              )}
            /> */
}
