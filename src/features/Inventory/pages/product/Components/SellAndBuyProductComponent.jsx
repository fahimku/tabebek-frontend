import { Autocomplete, Checkbox, FormControlLabel, Grid, TextField } from '@mui/material';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { getAccounts } from '../configs/ProductCategoryApi';
import i18next from 'i18next';
import { useParams } from 'react-router-dom';
import { handleProductActivityLogs } from '../configs/ProductCategorySlice';

export default function SellAndBuyProductComponent({ formik, setIsDraft }) {
  const { accountsList, singleProduct } = useSelector((s) => s.InventoryProductsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { id: productID } = useParams();

  const dispatch = useDispatch();
  useEffect(() => {
    if (accountsList.length === 0) dispatch(getAccounts());
  }, []);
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
                    if (productID) {
                      dispatch(
                        handleProductActivityLogs({
                          check: 'addUpdate',
                          id: `Selling Product`,
                          newLog: e.target.checked ? 'Yes' : 'No',
                          updatedBy: userData?.name,
                          newLog: singleProduct?.is_selling_product ? 'Yes' : 'No',
                        })
                      );
                    }
                    setIsDraft(true);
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
                  focused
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
                    if (productID) {
                      dispatch(
                        handleProductActivityLogs({
                          check: 'addUpdate',
                          id: `Selling Price`,
                          newLog: e.target.value || '',
                          updatedBy: userData?.name,
                          newLog: singleProduct?.selling_price || 'N/A',
                        })
                      );
                    }
                    setIsDraft(true);
                  }}
                  error={formik.touched.selling_price && Boolean(formik.errors.selling_price)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  InputLabelProps={{ shrink: true }}
                  id="selling_account"
                  name="selling_account"
                  options={accountsList}
                  getOptionLabel={(option) =>
                    `${option.account_code} - ${i18next.dir() === 'rtl' ? option.arabic_name : option.english_name}`
                  }
                  value={formik.values.selling_account}
                  onChange={(_, newValue) => {
                    formik.setFieldValue('selling_account', newValue);
                    setIsDraft(true);
                    if (productID) {
                      dispatch(
                        handleProductActivityLogs({
                          check: 'addUpdate',
                          id: `Selling Account`,
                          newLog: newValue?.english_name || '',
                          updatedBy: userData?.name,
                          newLog:
                            (singleProduct?.sale_account_information &&
                              singleProduct?.sale_account_information?.name) ||
                            'N/A',
                        })
                      );
                    }
                  }}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.selling_account && Boolean(formik.errors.selling_account)}
                  size="small"
                  renderInput={(params) => (
                    <TextField
                      focused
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
                  options={accountsList}
                  getOptionLabel={(option) =>
                    `${option.account_code} - ${i18next.dir() === 'rtl' ? option.arabic_name : option.english_name}`
                  }
                  value={formik.values.cogs_account}
                  onChange={(_, newValue) => {
                    formik.setFieldValue('cogs_account', newValue);
                    if (productID) {
                      dispatch(
                        handleProductActivityLogs({
                          check: 'addUpdate',
                          id: `COGS Account`,
                          newLog: newValue?.english_name || '',
                          updatedBy: userData?.name,
                          newLog:
                            (singleProduct?.cogs_account_information &&
                              singleProduct?.cogs_account_information?.name) ||
                            'N/A',
                        })
                      );
                    }
                    setIsDraft(true);
                  }}
                  onBlur={formik.handleBlur}
                  isInvalid={formik.touched.cogs_account && Boolean(formik.errors.cogs_account)}
                  size="small"
                  renderInput={(params) => (
                    <TextField
                      focused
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
                        if (productID) {
                          dispatch(
                            handleProductActivityLogs({
                              check: 'addUpdate',
                              id: `Selling price included VAT`,
                              newLog: e.target.checked ? 'Yes' : 'No',
                              updatedBy: userData?.name,
                              newLog: singleProduct?.selling_include_vat ? 'Yes' : 'No',
                            })
                          );
                        }
                        setIsDraft(true);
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
                        if (productID) {
                          dispatch(
                            handleProductActivityLogs({
                              check: 'addUpdate',
                              id: `POS product`,
                              newLog: e.target.checked ? 'Yes' : 'No',
                              updatedBy: userData?.name,
                              newLog: singleProduct?.pos_product ? 'Yes' : 'No',
                            })
                          );
                        }
                        setIsDraft(true);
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
                      setIsDraft(true);
                      if (productID) {
                        dispatch(
                          handleProductActivityLogs({
                            check: 'addUpdate',
                            id: `Buying product`,
                            newLog: e.target.checked ? 'Yes' : 'No',
                            updatedBy: userData?.name,
                            newLog: singleProduct?.is_buying_product ? 'Yes' : 'No',
                          })
                        );
                      }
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
                    focused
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
                      if (productID) {
                        dispatch(
                          handleProductActivityLogs({
                            check: 'addUpdate',
                            id: `Buying Price`,
                            newLog: e.target.value,
                            updatedBy: userData?.name,
                            newLog: singleProduct?.buying_price,
                          })
                        );
                      }
                      formik.setFieldValue(`buying_price`, e.target.value);
                      setIsDraft(true);
                    }}
                    error={formik.touched.buying_price && Boolean(formik.errors.buying_price)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id={'buying_account'}
                    name={'buying_account'}
                    options={accountsList}
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    getOptionLabel={(option) =>
                      `${option.account_code} - ${i18next.dir() === 'rtl' ? option.arabic_name : option.english_name}`
                    }
                    value={formik.values.buying_account}
                    onChange={(_, newValue) => {
                      formik.setFieldValue('buying_account', newValue);
                      if (productID) {
                        dispatch(
                          handleProductActivityLogs({
                            check: 'addUpdate',
                            id: `Purchase Account`,
                            newLog: newValue?.english_name,
                            updatedBy: userData?.name,
                            newLog: singleProduct?.purchase_account_information?.english_name,
                          })
                        );
                      }
                      setIsDraft(true);
                    }}
                    onBlur={formik.handleBlur}
                    renderInput={(params) => (
                      <TextField
                        focused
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
                          if (productID) {
                            dispatch(
                              handleProductActivityLogs({
                                check: 'addUpdate',
                                id: `Buying price included VAT`,
                                newLog: e?.target?.checked ? 'Yes' : 'No',
                                updatedBy: userData?.name,
                                newLog: singleProduct?.buying_include_vat ? 'Yes' : 'No',
                              })
                            );
                          }
                          setIsDraft(true);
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
