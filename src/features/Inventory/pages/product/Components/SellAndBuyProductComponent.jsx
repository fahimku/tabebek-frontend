import { Autocomplete, Checkbox, FormControlLabel, Grid, TextField } from '@mui/material';
import React from 'react';

const accounts = [
  { value: 'Account1', label: 'Account 1' },
  { value: 'Account2', label: 'Account 2' },
];

export default function SellAndBuyProductComponent({ formik }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  name={'is_selling_product'}
                  color="primary"
                  checked={formik.values.is_selling_product || false}
                  onChange={(e) => {
                    formik.setFieldValue(`is_selling_product`, e.target.checked);
                  }}
                />
              }
              label={`Selling The Product`}
            />
          </Grid>
          {formik.values.is_selling_product ? (
            <>
              <Grid item xs={12} sm={6}>
                <TextField
                  name={`selling_price`}
                  sx={{
                    direction: 'rtl',
                  }}
                  variant="outlined"
                  fullWidth
                  label={`Selling Price`}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  size="small"
                  type="text"
                  value={formik.values.selling_price.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                  onChange={(e) => {
                    e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                    formik.setFieldValue(`selling_price`, e.target.value);
                  }}
                  error={formik.touched.selling_price && Boolean(formik.errors.selling_price)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  InputLabelProps={{ shrink: true }}
                  id="selling_account"
                  name="selling_account"
                  options={accounts}
                  getOptionLabel={(option) => option.label}
                  value={formik.values.selling_account}
                  onChange={(_, newValue) => formik.setFieldValue('selling_account', newValue)}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.selling_account && Boolean(formik.errors.selling_account)}
                  size="small"
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      label="Sales Account"
                      placeholder="chose"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  InputLabelProps={{ shrink: true }}
                  id="cogs_account"
                  name="cogs_account"
                  options={accounts}
                  getOptionLabel={(option) => option.label}
                  value={formik.values.cogs_account}
                  onChange={(_, newValue) => formik.setFieldValue('cogs_account', newValue)}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.cogs_account && Boolean(formik.errors.cogs_account)}
                  size="small"
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      label="COGS Account"
                      placeholder="chose"
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      name={'selling_price_include_VAT'}
                      color="primary"
                      checked={formik.values.selling_price_include_VAT || false}
                      onChange={(e) => {
                        formik.setFieldValue(`selling_price_include_VAT`, e.target.checked);
                      }}
                    />
                  }
                  label={`Selling Price Included VAT`}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      name={'POS_product'}
                      color="primary"
                      checked={formik.values.POS_product || false}
                      onChange={(e) => {
                        formik.setFieldValue(`POS_product`, e.target.checked);
                      }}
                    />
                  }
                  label={`POS Product`}
                />
              </Grid>
            </>
          ) : (
            <></>
          )}
        </Grid>
      </Grid>

      <Grid item xs={12} md={6}>
        {formik.values.product_type !== 'Product' ? (
          <></>
        ) : (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    name={'is_buying_product'}
                    color="primary"
                    checked={formik.values.is_buying_product || false}
                    onChange={(e) => {
                      formik.setFieldValue(`is_buying_product`, e.target.checked);
                    }}
                  />
                }
                label={`Buying The Product`}
              />
            </Grid>
            {formik.values.is_buying_product ? (
              <>
                <Grid item xs={12} sm={6}>
                  <TextField
                    name={`buying_price`}
                    label={'Buying Price'}
                    sx={{
                      direction: 'rtl',
                    }}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    variant="outlined"
                    fullWidth
                    size="small"
                    type="text"
                    value={formik.values.buying_price.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`buying_price`, e.target.value);
                    }}
                    error={formik.touched.buying_price && Boolean(formik.errors.buying_price)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id={'buying_account'}
                    name={'buying_account'}
                    options={accounts}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    getOptionLabel={(option) => option.label}
                    value={formik.values.buying_account}
                    onChange={(_, newValue) => formik.setFieldValue('buying_account')}
                    onBlur={formik.handleBlur}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        label={'Purchase Account'}
                        placeholder="chose"
                      />
                    )}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        size="small"
                        name={'buying_price_include_VAT'}
                        color="primary"
                        checked={formik.values.buying_price_include_VAT || false}
                        onChange={(e) => {
                          formik.setFieldValue(`buying_price_include_VAT`, e.target.checked);
                        }}
                      />
                    }
                    label={`Buying Price Included VAT`}
                  />
                </Grid>
              </>
            ) : (
              <></>
            )}
          </Grid>
        )}
      </Grid>
    </Grid>
  );
}
