import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

function EmployeeAccounts({}) {
  const { accountsList } = useSelector((state) => state.AccountsSlice);

  const { handleSubmit, control } = useForm({
    defaultValues: {
      sales_ac: {},
      vat_acc: {},
      payable_acc: null,
      discount_acc: null,
      advance_acc: null,
    },
  });

  const onSubmit = (data) => {
    // Handle form submission here
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box sx={{ width: '100%' }}>
        <Typography variant="h5" gutterBottom>
          Customer Accounts
        </Typography>
        <Grid container spacing={2} component="div">
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              name="sales_ac"
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Sales Account" />}
              control={control}
            />
          </Grid>
          {/* Repeat the above Grid and Autocomplete sections for other fields (vat_acc, payable_acc, discount_acc, advance_acc) */}
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              name="vat_acc"
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Vat Account" />}
              control={control}
            />
          </Grid>
          {/* Add similar sections for other fields (payable_acc, discount_acc, advance_acc) */}
          <Grid item xs={12} sx={{ textAlign: 'right' }}>
            <MuiSubmitBtn type="submit" width="5.5rem" height="2.2rem" text="Submit" />
          </Grid>
        </Grid>
      </Box>
    </form>
  );
}

 
export default EmployeeAccounts;
