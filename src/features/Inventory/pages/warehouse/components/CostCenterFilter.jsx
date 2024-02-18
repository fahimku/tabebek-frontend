import { Grid, MenuItem } from '@mui/material';
import React, { useEffect } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { handleChartOffAccountsList } from 'src/features/accounts/config/AccountsSlice';
import FilterListIcon from '@mui/icons-material/FilterList';
function CostCenterFilter() {
  const dispatch = useDispatch();

  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      name: '',
    },
  });
  const handleFilter = (data) => {
    console.log('data0', data);
    dispatch(
      handleChartOffAccountsList({
        check: 'filterCostCenter',
        item: data,
      })
    );
  };

  // console.log('levelList', levelList);
  return (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={6} md={2}>
        <MuiTextField
          name="name"
          label={t('Name')}
          required={false}
          control={control} 
          rules={{
            required: false,
          }}
          changehandler={(newValue)=>handleFilter(newValue)}
        />
      </Grid> 
      {/* <Grid item xs={6} md={2}>
        <MuiSubmitBtn  text={t('filter')} />
      </Grid> */}
    </Grid>
  );
}

export default CostCenterFilter;
