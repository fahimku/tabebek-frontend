import { Autocomplete, Box, Grid, TextField, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { useState } from 'react';
function CustomerAccounts({}) {
  const { accountsList } = useSelector((state) => state.AccountsSlice);

  console.log('accountsList', accountsList);
  const { handleSubmit, control, reset, setValue } = useForm({
    sales_ac: '',
    vat_acc: '',
    payable_acc: '',
    discount_acc: '',
    advance_acc: '',
  });

  const [sales, setSales] = useState(null);
  const [vat, setVat] = useState(null);
  const [payable, setPayable] = useState(null);
  const [discount, setDiscount] = useState(null);
  const [advance, setAdvance] = useState(null);

  const [obj, setObj] = useState({
    sales_ac: null,
    vat_acc: null,
    payable_acc: null,
    discount_acc: null,
    advance_acc: null,
  });

  const handleChange = (value, key) => {
    console.log(value, key);

    setObj((prev) => ({
      ...prev,
      [key]: value,
    }));

    console.log(obj);
  };

  const onFinish = (data) => {
    let obj = {
      sales_ac: data?.sales_ac,
      vat_acc: data?.vat_acc,
      payable_acc: data?.payable_acc,
      discount_acc: data?.discount_acc,
      advance_acc: data?.advance_acc,
    };

    console.log(obj);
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
        <Typography variant="h5" color={(t)=>t.palette.primary.main}  gutterBottom>
          Customer Accounts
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
            <MuiAutoComplete
              name="sales_ac"
              label={t('Sales Account')}
              list={accountsList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name || ''}
              value={sales}
              changehandler={(newValue) => setSales(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="vat_acc"
              label={t('Vat Account')}
              list={accountsList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name || ''}
              value={vat}
              changehandler={(newValue) => setVat(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="payable_acc"
              label={t('Payable Account')}
              list={accountsList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name || ''}
              value={payable}
              changehandler={(newValue) => setPayable(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="discount_acc"
              label={t('Discount Account')}
              list={accountsList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name || ''}
              value={discount}
              changehandler={(newValue) => setDiscount(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="advance_acc"
              label={t('Advance Account')}
              list={accountsList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.english_name || '' }
              value={advance}
              changehandler={(newValue) => setAdvance(newValue)}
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
            {/* <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" /> */}
            <MuiSubmitBtn type="submit" width="5.5rem" height="2.2rem" text="Submit" />
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default CustomerAccounts;
