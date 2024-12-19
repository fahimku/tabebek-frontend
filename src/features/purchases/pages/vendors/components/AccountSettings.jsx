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
import { handleVendorActivityLogs } from '../config/VendorSlice';

const AccountSettings = ({ control, setValue, watch }) => {
  const { accountSettingsTypes, chartAccountsDropdown } = useSelector((state) => state.AccountsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleVendor } = useSelector((state) => state.VendorSlice);
  const dispatch = useDispatch();

  const { fields, append, replace } = useFieldArray({
    control,
    name: 'account_setting',
  });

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
                changehandler={(newValue) => {
                  setValue(`account_setting[${index}].account_id`, newValue || '');

                  dispatch(
                    handleVendorActivityLogs({
                      check: 'addUpdate',
                      id: accountSettingsTypes[index]?.keyword || 'Account',
                      newLog: newValue.account_code + ' - ' + newValue?.english_name,
                      updatedBy: userData?.name,
                      prevValue:
                        singleVendor?.account_setting &&
                        singleVendor?.account_setting[index] &&
                        singleVendor?.account_setting[index]?.account_information
                          ? `${singleVendor?.account_setting[index]?.account_information?.account_code} - ${singleVendor?.account_setting[index]?.account_information?.english_name}`
                          : '',
                    })
                  );
                }}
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
