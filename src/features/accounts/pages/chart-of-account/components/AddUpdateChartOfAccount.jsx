import React from 'react';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import { Controller, useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import {
  AddAccounts,
  GetAccountTypes,
  GetAccTags,
  GetAllAccountForSearch,
  GetAllAccountsTree,
  UpdateAccounts,
} from 'src/features/accounts/config/AccountsApi';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleChartOffAccountsList } from 'src/features/accounts/config/AccountsSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const AddUpdateChartOfAccount = ({ open, close, item, mode }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      account_id: '',
      account_type_id: '',
      english_name: '',
      other_name: '',
      account_code: '',
      opening_balance: 0,
      balance_type: 'Credit',
      description: '',
      accept_payments: false,
      enable_status: false,
      tag_ids: [],
    },
  });
  const { accountsList, accountTypeList, AccTagsList, addChildAccount } = useSelector((state) => state.AccountsSlice);

  useEffect(() => {
    if (item?.id && mode === 'Edit') {
      console.log({ item });
      dispatch(GetAccountTypes(!item?.account_id ? '' : item?.parent_account_information?.account_type_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const typeData = data?.data;
            const findOne = typeData?.find((i) => i?.id === item?.account_type_id);
            console.log({ findOne, typeData, selected: item?.account_type_id, item });
            setValue('account_id', item?.parent_account_information);
            setValue('account_type_id', findOne?.id);
            setValue('english_name', item?.english_name);
            setValue('other_name', item?.other_name);
            setValue('account_code', item?.account_code);
            setValue('opening_balance', item?.opening_balance);
            setValue('balance_type', item?.balance_type);
            setValue('description', item?.description);
            setValue('accept_payments', item?.accept_payments);
            setValue('enable_status', !item?.enable_status);
            setValue('tag_ids', item?.tag_information || []);
          }
        });
    }
    if (AccTagsList?.length === 0) {
      dispatch(
        GetAccTags({
          name: '',
          other_name: '',
        })
      );
    }
  }, []);

  const handleParentAccountObj = (newValue) => {
    if (newValue) {
      dispatch(GetAccountTypes(newValue.account_type_id));
    }
  };

  const handleAddUpdateAccount = (data) => {
    // console.log('data', data, addChildAccount);
    // return;
    const tagIds = data?.tag_ids?.map((i) => i?.id).toString();
    const body = {
      id: item?.id,
      obj: {
        account_id: addChildAccount?.account_id
          ? addChildAccount?.account_id
          : data?.account_id?.id === 0
            ? ''
            : data?.account_id?.id || '',
        account_type_id: data?.account_type_id || data?.account_id?.account_type_id || addChildAccount?.account_type_id,
        account_code: data?.account_code,
        english_name: data?.english_name,
        other_name: data?.other_name || '',
        description: data?.description || '',
        accept_payments: data?.accept_payments ?? false,
        opening_balance: data?.opening_balance || 0,
        balance_type: data?.balance_type ?? null,
        enable_status: !data?.enable_status || false,
        tag_ids: tagIds || '',
      },
    };

    if (item?.id && mode === 'Edit') {
      dispatch(UpdateAccounts(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleChartOffAccountsList({
                check: 'update',
                item: data.data,
              })
            );
            dispatch(GetAllAccountsTree());
            handleReset();
            close();
          }
        });
    } else {
      dispatch(AddAccounts(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleChartOffAccountsList({
                check: 'add',
                item: data.data,
              })
            );
            dispatch(GetAllAccountsTree());
            close();
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    reset();
    close();
  };

  return (
    <>
      <MuiDialog
        close={() => handleReset()}
        open={open}
        title={mode === 'Edit' && item?.id ? t('Update Account') : t('Add New Account')}
        size="md"
      >
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdateAccount(data))}
        >
          {mode !== 'Child' && (
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="account_id"
                label={t('Parent Account')}
                disabled={mode === 'Edit'}
                isRequired={mode === 'Add'}
                list={accountsList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) =>
                  option?.account_code || option?.english_name
                    ? `${option?.account_code || ''} ${option?.english_name || ''}`
                    : ''
                }
                changehandler={(newValue) => handleParentAccountObj(newValue)}
                onOpen={() => dispatch(GetAllAccountForSearch())}
                control={control}
                rules={{
                  required: mode === 'Add',
                }}
              />
            </Grid>
          )}
          {!addChildAccount?.account_type_id && (
            <Grid item xs={12} md={!addChildAccount?.account_type_id && mode === 'Child' ? 12 : 6}>
              <MuiSelect
                name="account_type_id"
                label={t('Account Type')}
                // disabled={mode === 'Edit' || mode === 'Child'}
                isRequired={mode === 'Add'}
                changeHandler={(newValue) => setValue('account_type_id', newValue)}
                control={control}
                rules={{
                  required: mode === 'Add',
                }}
              >
                <MenuItem disabled value="">
                  Choose
                </MenuItem>
                {accountTypeList?.map((item) => (
                  <MenuItem key={item.id} value={item?.id}>
                    {item?.account_category}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
          )}
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="english_name"
              label={t('English Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
                validate: (value) => {
                  return !!value.trim();
                },
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="other_name"
              label={t('Other Name')}
              // isRequired={true}
              control={control}
              // rules={{
              //   required: false,
              //   validate: (value) => {
              //     return !!value.trim();
              //   },
              // }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="account_code"
              type="number"
              label={t('Account Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6} display="flex">
            <Box
              sx={{
                width: '80%',
                '.MuiOutlinedInput-notchedOutline': {
                  borderRight: 'none !important',
                  borderRadius: '4px 0 0 4px !important',
                },
              }}
            >
              <MuiTextField
                type="number"
                name="opening_balance"
                label={t('Opening Balance')}
                control={control}
                rules={{
                  required: false,
                }}
                inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              />
            </Box>
            <Box
              sx={{
                width: '20%',
                '.MuiOutlinedInput-notchedOutline': {
                  borderRadius: '0 4px 4px 0 !important',
                },
              }}
            >
              <MuiSelect
                label=""
                name="balance_type"
                control={control}
                rules={{
                  required: false,
                }}
              >
                {OpType.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          </Grid>
          {console.log({ AccTagsList })}
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name="tag_ids"
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  multiple
                  options={AccTagsList || []}
                  disableCloseOnSelect
                  limitTags={1}
                  size="small"
                  sx={buStyle}
                  value={value}
                  onChange={(_, newValue) => {
                    onChange(newValue); // update react-hook-form state
                  }}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.name || ''}
                  renderTags={(tagValue, getTagProps) => {
                    console.log({ tagValue });
                    return tagValue
                      ? tagValue?.slice(0, 1)?.map((option, index) => (
                          <React.Fragment key={option?.id}>
                            <Chip {...getTagProps({ index })} label={option?.name || ''} />
                            {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                          </React.Fragment>
                        ))
                      : '';
                  }}
                  renderOption={(props, option, { selected }) => (
                    <li {...props}>
                      <FormControlLabel
                        label={option?.name || ''}
                        control={<Checkbox size="small" checked={selected} />}
                      />
                    </li>
                  )}
                  renderInput={(params) => <TextField {...params} label="Tags" placeholder="Choose" focused />}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="accept_payments"
              label="Accept Payments"
              control={control}
              rules={{
                required: false,
              }}
            />
            <MuiCheckBox
              name="enable_status"
              label="Enable Status"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="description"
              label={t('Description')}
              multiline={true}
              rows={3}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid
            item
            xs={12}
            sx={{
              margin: { xs: '15px 0', xxl: '20px 0', xxxl: '30px 0' },
              textAlign: 'right',
            }}
          >
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              variant="contained"
              type="submit"
              width="5.5rem"
              height="2.2rem"
              text={mode === 'Edit' && item?.id ? 'Update' : 'Add'}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateChartOfAccount;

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

const OpType = [
  {
    value: 'Credit',
    label: 'Credit',
  },
  {
    value: 'Debit',
    label: 'Debit',
  },
];
// useEffect(() => {
//   console.log(mode);
//   if (!actionId || !mode) {
//     setValue('account_code', accountNo);
//   }
// }, [accountNo]);
// useEffect(() => {
//   if (!actionId || addAccount) {
//     setValue('account_code', accountNo);
//   }
// }, [accountNo]);

// renderOption={(props, option, { selected }) => (
//   <li {...props}>
//     <span
//       style={{
//         backgroundColor: option.status === 1 ? option.color : '',
//         color: option.status === 1 ? '#fff' : option.color,
//         display: 'flex',
//       }}
//     >
//       {option?.account_code || option?.english_name
//         ? `${option?.account_code || ''} ${option?.english_name || ''}`
//         : ''}
//     </span>
//     {option.id === 0 && (
//       <AccountTreeIcon
//         sx={{
//           fill: option.status === 1 ? '#fff' : option.color,
//           fontSize: '14px',
//         }}
//       />
//     )}
//   </li>
// )}
// const handleChange = (newValue) => {
//   if (mode) {
//     let account_code = accountTypeList.find((e) => e.id === newValue)?.new_code;
//     // sajeer // setValue('account_code', account_code);
//   }
//   // dispatch(GetAccountTypes(newValue.account_type_id));
// };
