import * as React from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import { useState } from 'react';
import {
  AddCostCenter,
  GetAddChildDetails,
  GetAllCostCenterForSearch,
  GetAllCostCenterTree,
  UpdateCostCenter,
} from 'src/features/accounts/config/AccountsApi';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import { useRef } from 'react';
import {
  addWarehouse,
  childChartAccount,
  GetWarehouseData,
  parentWarehouse,
  updateWarehouse,
  warehouseTreeView,
} from '../configs/InventoryWhereHouseApi';

const AddUpdateWarehouse = ({ open, close, item, mode, selectedItem }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { costCenterList, singleCostCenter, businessUnitsList } = useSelector((state) => state.AccountsSlice);
  const { singleRecord } = useSelector((state) => state.InventoryWhereHouseSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      code: '',
      name: '',
      other_name: '',
      parent_id: '',
      account_id: '',
      business_unit_id: '',
      is_disable: false,
      description: '',
    },
  });


  const [selectedBranches, setSelectedBranches] = useState([]);
  const [bussinessUnits, setBussinessUnits] = useState([]);
  const [accountsList, setAccountsList] = useState([]);
  const [parentWarehouseList, setParentWarehouseList] = useState([]);
  useEffect(() => {
    if (watch('parent_id')?.id) {
      const selectedParentWarehouse = watch("parent_id");
      const selectedAccount = accountsList.filter(item => item.id === selectedParentWarehouse?.account_information?.id)
      setValue("account_id", selectedAccount[0] || singleRecord?.account_information);
      if (selectedParentWarehouse?.business_unit_information?.length === 1) {
        setSelectedBranches(logedinBusinessunitList.filter(item => item?.id === selectedParentWarehouse?.business_unit_information[0]?.id));
        setValue("business_unit_id", selectedBranches)
      } 
    }
  }, [watch('parent_id')]);


  useEffect(() => {
    dispatch(childChartAccount())
      .unwrap() 
      .then(({ data }) => {
        if (data.success) {
          setAccountsList(data?.data);
        }
      });

    if (item?.id && mode === 'Edit' ) {
      if (fetchRef.current) return;
      fetchRef.current = true;

      dispatch(GetWarehouseData(item?.id)).unwrap().then(({ data :{data, success} }) => {
        if(success) {
          setValue('code', data?.code);
          setValue('name', data?.name);
          setValue('other_name', data?.other_name);
          setValue('is_disable', data?.is_disable);
          setValue('parent_id', data?.parent_information !== null ? data?.parent_information : "");
          setSelectedBranches(data?.business_units);
          setValue('business_unit_id', data?.business_units ? data?.business_units[0] : '');
          setValue('account_id', data?.account_information ?  data?.account_information : '');
          setValue('description', data?.description || ''); 
        }
      })

      if (singleRecord?.business_units?.length > 0) {
        setSelectedBranches(singleRecord?.business_units);
      }
    }

    if (mode === 'Child') {
      if (costCenterList.length === 0) {
        dispatch(GetAllCostCenterForSearch())
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('parent_id', data[data.length > 0 && data?.findIndex((e) => e.id === item?.id)]);
          });
      } else {
        setValue(
          'parent_id',
          costCenterList[costCenterList.length > 0 && costCenterList?.findIndex((e) => e.id === item?.id)]
        );
      }

      setBussinessUnits(businessUnitsList);
      setSelectedBranches(businessUnitsList?.filter((e) => e.checkbox_status));
    }
  }, [singleRecord, mode]);

  const handleParantChange = (newValue) => {
    setSelectedBranches([]);
    if (newValue) {
      setBussinessUnits(newValue.business_units);
    } else {
      setBussinessUnits(logedinBusinessunitList);
    }
  };


  console.log(watch("account_id"));

  const handleAddUpdateWarehouse = async (data) => {
    console.log({ data });
    const args = {
      code: data?.code || '',
      name: data?.name || '',
      other_name: data?.other_name || '',
      parent_id: data?.parent_id?.id || '',
      account_id: data?.account_id?.id || '',
      business_units: [selectedBranches[0]?.id ]|| '',
      is_disable: data?.is_disable || false,
      description: data?.description || '',
      comment: '',
      activity_log: '',
    };
    dispatch(item?.id && mode === 'Edit' ? updateWarehouse({ id: singleRecord.id, ...args }) : addWarehouse(args))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleReset();
        }
      });
  };

  const handleReset = () => {
    dispatch(warehouseTreeView());
    close();
    reset();
  };

  return (
    <>
      <MuiDialog
        open={open}
        close={close}
        size="md"
        title={mode === 'Edit' ? t('Update Warehouse') : t('Add Warehouse')}
      >
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdateWarehouse(data))}
        >
          {mode && (
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="parent_id"
                label={t('Parent Warehouse')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={parentWarehouseList}
                value={watch('parent_id') || ''}
                getOptionLabel={(option) => (option?.code ? `${option?.code} - ${option?.name}` : '')}
                changehandler={(newValue) => handleParantChange(newValue)}
                onOpen={() =>
                  dispatch(parentWarehouse())
                    .unwrap()
                    .then(({ data }) => {
                      if (data.success) {
                        setParentWarehouseList(data?.data);
                        
                      }
                    })
                }
                control={control}
                rules={{
                  required: false,
                }}
              />
              
            </Grid>
          )}
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="code"
              label={t('Code')}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="name"
              label={t('English Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="other_name"
              label={t('Other Name')}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              sx={insuranceStyle}
              name="account_id"
              size="small"
              list={accountsList}
              label={"Account"}
              value={watch('account_id')}
              onChange={(event, newValue) => {
                setValue('account_id', newValue);
              }}
              getOptionLabel={(option) =>
                option?.account_code && option?.english_name ? option?.account_code + ' - ' + option?.english_name : ''
              }
              renderInput={(params) => <TextField required focused {...params} label={t('Accounts')} placeholder="Choose" />}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              multiple
              sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={logedinBusinessunitList}
              disableCloseOnSelect={true}
              value={selectedBranches}
              onChange={(_, newValue) => setSelectedBranches(newValue)}
              getOptionLabel={(option) => option?.name || logedinBusinessunitList[0]?.name}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => <TextField focused required {...params} label={t('branch')} placeholder={t('search')} />}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="description"
              label={t('Description')}
              isRequired={false}
              rows={3}
              multiline
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6} display="flex">
            <MuiCheckBox
              name="is_disable"
              label="Is Disabled ?"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} display="flex" justifyContent="flex-end">
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              type="submit"
              variant="contained"
              width="5.5rem"
              height="2.2rem"
              text={mode === 'Edit' ? t('Update') : t('Add')}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateWarehouse;
