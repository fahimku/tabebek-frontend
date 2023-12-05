import { Autocomplete, Box, Grid, TextField, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
function VendorAccounts({}) {
  const { accountsList } = useSelector((state) => state.AccountsSlice);

  console.log('accountsList', accountsList);
  const { handleSubmit, control, reset, setValue } = useForm({
    employee_id: '',
    name: '',
    other_name: '',
    phone: '',
    national_id: '',
    hiring_date: '',
    business_unit_id: null,
    department_id: '',
    is_inactive: false,
  });
  const onFinish = (data) => {
    let obj = {
      employee_id: data?.employee_id,
      name: data?.name,
      other_name: data?.other_name,
      phone: data?.phone,
      national_id: data?.national_id,
      hiring_date: data?.hiring_date,
      business_unit_id: selectedBranches.map((e) => e.id).toString(),
      department_id: data?.department_id?.id,
      is_inactive: data?.is_inactive,
    };
    let body = {
      id: actionID?.id,
      obj: obj,
    };
    console.log(body);
    // if (actionID?.id) {
    //   dispatch(UpdateEmployee(body))
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data.success) {
    //         dispatch(
    //           handleEmployee({
    //             check: 'update',
    //             item: body,
    //           })
    //         );
    //         setShow(false);
    //         setActionID({});
    //         reset();
    //       }
    //     });
    // } else {
    //   dispatch(AddEmployee(obj))
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data.success) {
    //         dispatch(
    //           GetAllEmployee({
    //             start_point: page1,
    //             limit: rowsPerPage1,
    //           })
    //         );
    //         setShow(false);
    //         reset();
    //       }
    //     });
    // }
  };
  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Typography variant="h5" gutterBottom>
          Vendor Accounts
        </Typography>
        <Grid
          container
          marginTop
          sx={{ padding: '20px' }}
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => onFinish(data))}
        >
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              name=""
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Sales Accounts" />}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              id="combo-box-demo"
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Sales Accounts" />}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              id="combo-box-demo"
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Sales Accounts" />}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name}
              size="small"
              fullWidth
              disablePortal
              id="combo-box-demo"
              options={accountsList}
              renderInput={(params) => <TextField {...params} label="Sales Accounts" />}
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
            {/* <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" /> */}
            <MuiSubmitBtn type="submit" width="5.5rem" height="2.2rem" text="Submit" />
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default VendorAccounts;
