// created by israil gulzar
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Grid, Box, IconButton, Autocomplete, Typography } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import { HeadTitle, StyledDataTable, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import CustomSwitch from 'src/components/form/CustomSwitch';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { toast } from 'react-toastify';
import MuiModal from 'src/components/ui/MuiModal';
import {
  addPaymentMode,
  editPaymentMethod,
  GetBranchTax,
  getBusinessUnits,
  updatePaymentMethod,
} from './config/ModeOfPaymentApi';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { getChartAccountsDropdown } from '../../config/AccountsApi';

const AddUpdatePaymentMode = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const { businessUnitsList, branchTaxList } = useSelector(({ ModeOfPaymentSlice }) => ModeOfPaymentSlice);
  const { chartAccountsDropdown } = useSelector(({ AccountsSlice }) => AccountsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const initialValues = {
    mode: '',
    type: 'Cash',
    enable_status: true,
    amount_value: null,
    charge_account_id: '',
    tax_account_id: '',
    tax_id: '',
    charges_type: '%',
    apply_charges: '',
    branches: id
      ? []
      : [
          {
            business_unit_id: null,
            account_id: null,
          },
        ],
  };

  const validationSchema = Yup.object({
    branches: Yup.array().of(
      Yup.object({
        business_unit_id: Yup.object().required('Business Unit ID is required'),
        account_id: Yup.object().required('Account ID is required'),
      })
    ),
    mode: Yup.string().required('mode'),
    apply_charges: Yup.number()
      // .required('Apply charges is required')
      .typeError('Apply charges must be a number')
      .when('charges_type', {
        is: '%',
        then: (schema) => schema.max(100, 'Percentage cannot exceed 100').min(0, 'Percentage must be at least 0'),
        otherwise: (schema) => schema.min(0, 'Amount must be at least 0'), // Ensure positive amounts
      }),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      const obj = values;
      obj.charge_account_id = obj?.charge_account_id?.id || '';
      obj.tax_account_id = obj?.tax_account_id?.id || '';
      obj.tax_id = obj?.tax_id?.id || '';
      obj.branches =
        obj.branches &&
        obj.branches.length > 0 &&
        obj.branches.map((val) => {
          return {
            business_unit_id: val?.business_unit_id?.id,
            account_id: val?.account_id?.id,
          };
        });

      dispatch(id ? updatePaymentMethod({ id, ...obj }) : addPaymentMode(obj)).then((data) => {
        if (data?.payload?.data?.success) {
          navigate('/accounts/modes-of-payment/');
        }
      });
    },
  });

  const handleAddRow = () => {
    const rows = formik.values.branches;

    // Check if any existing row has at least one empty column
    const hasEmptyColumn =
      rows &&
      rows.length > 0 &&
      rows.some(({ business_unit_id, account_id }) => {
        return !business_unit_id || !account_id;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('branches', [
        ...rows,
        {
          business_unit_id: null,
          account_id: null,
        },
      ]);
    }
  };

  const deleteRow = (index = actionIndex) => {
    const updatedRows = [...formik.values.branches];

    if (updatedRows.length === 1) {
      formik.setFieldValue('branches', []);
    } else {
      updatedRows.splice(index, 1);
      formik.setFieldValue('branches', updatedRows);
    }
  };

  const handleRemoveRow = (index) => {
    const { account_id, business_unit_id } = formik.values.branches[index];

    if (!account_id || !business_unit_id) {
      return deleteRow(index);
    }
    setActionIndex(index);
    setOpenDelete(true);
  };

  useEffect(() => {
    if (id) {
      setLoading(true);
      dispatch(editPaymentMethod(id)).then((editData) => {
        const { data } = editData.payload.data;
        if (editData.payload.data.success) {
          dispatch(getChartAccountsDropdown())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const mainAcc = data?.data?.find((i) => i?.id == editData?.payload?.data?.data?.charge_account_id);
                const taxAcc = data?.data?.find((i) => i?.id == editData?.payload?.data?.data?.tax_account_id);
                formik.setFieldValue('charge_account_id', mainAcc);
                formik.setFieldValue('tax_account_id', taxAcc);
              }
            });
          dispatch(GetBranchTax())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const mainTax = data?.data?.find((i) => i?.id == editData?.payload?.data?.data?.tax_id);
                formik.setFieldValue('tax_id', mainTax);
              }
            });

          formik.setFieldValue('mode', data?.mode);
          formik.setFieldValue('type', data?.type);
          formik.setFieldValue('enable_status', data?.enable_status);
          formik.setFieldValue('charges_type', data?.charges_type);
          formik.setFieldValue('apply_charges', data?.apply_charges);
          formik.setFieldValue(
            'branches',
            data?.branches.length > 0 &&
              data?.branches.map((val) => {
                return {
                  account_id: val?.account_information,
                  business_unit_id: val?.business_unit_information,
                };
              })
          );
        }
        setLoading(false);
      });
      if (businessUnitsList.length === 0) {
        dispatch(getBusinessUnits(userData?.id));
      }
    } else {
      if (chartAccountsDropdown?.length === 0) {
        dispatch(getChartAccountsDropdown());
      }
      if (businessUnitsList.length === 0) {
        dispatch(getBusinessUnits(userData?.id));
      }
    }
  }, [id]);

  useEffect(() => {
    if (isConfirm) {
      deleteRow();

      // Reset state variables
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  const handleChargeAccountChange = (newValue) => {
    formik.setFieldValue(`charge_account_id`, newValue);
    if (!newValue) {
      formik.setFieldValue(`apply_charges`, 0);
      formik.setFieldValue(`tax_account_id`, '');
      formik.setFieldValue(`tax_id`, '');
    }
  };

  const handleOpenVatDropdown = () => {
    if (branchTaxList?.length === 0) {
      dispatch(GetBranchTax());
    }
  };

  const nameValue = (obj) => (obj?.account_code ? `${obj?.account_code || ''} - ${obj?.english_name || ''}` : '');

  const tableColumns = [
    {
      name: 'No.',
      sortable: false,
      width: '3.75rem',
      cell: (_, index) => <Typography>{index + 1}</Typography>,
    },
    {
      name: 'Business Units',
      sortable: false,
      style: { padding: '0' },
      cell: (_, index) => (
        <Box
          sx={{
            border:
              formik.touched.branches?.[index]?.business_unit_id &&
              Boolean(formik.errors.branches?.[index]?.business_unit_id)
                ? '1px  solid red'
                : 'none',
            width: '100%',
            p: '0',
            m: '0',
          }}
        >
          <Autocomplete
            options={businessUnitsList || []}
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            fullWidth
            defaultValue={businessUnitsList}
            getOptionLabel={(option) => option?.name || ''}
            value={formik.values.branches?.[index]?.business_unit_id || null}
            getOptionSelected={(option, value) => option?.id?.toString() == value?.id?.toString()}
            isOptionEqualToValue={(option, value) => option?.id?.toString() == value?.id?.toString()}
            onChange={(event, newValue) => {
              const { branches } = formik.values;

              // Check if the selected business unit is already selected in another row
              const isBusinessUnitAlreadySelected =
                branches &&
                branches.length > 0 &&
                branches.some(
                  (branch, i) => i !== index && branch.business_unit_id && branch.business_unit_id.id === newValue.id
                );

              if (isBusinessUnitAlreadySelected) {
                // Show a toast message for duplicate business unit selection
                toast.warning('Business unit must be unique for each row.');
              } else {
                formik.setFieldValue(`branches[${index}].business_unit_id`, newValue);
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                size="small"
                error={
                  formik.touched.branches?.[index]?.business_unit_id &&
                  Boolean(formik.errors.branches?.[index]?.business_unit_id)
                }
              />
            )}
          />
        </Box>
      ),
    },
    {
      name: 'Accounts',
      sortable: false,
      style: { padding: '0' },
      cell: (_, index) => (
        <Box
          sx={{
            border:
              formik.touched.branches?.[index]?.account_id && Boolean(formik.errors.branches?.[index]?.account_id)
                ? '1px  solid red'
                : 'none',
            width: '100%',
            p: '0',
            m: '0',
          }}
        >
          <Autocomplete
            options={chartAccountsDropdown || []}
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            getOptionSelected={(option, value) => option.id === value.id}
            defaultValue={chartAccountsDropdown}
            fullWidth
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => nameValue(option)}
            value={formik.values.branches?.[index]?.account_id || null}
            onChange={(event, newValue) => {
              formik.setFieldValue(`branches[${index}].account_id`, newValue);
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                variant="outlined"
                size="small"
                error={
                  formik.touched.branches?.[index]?.account_id && Boolean(formik.errors.branches?.[index]?.account_id)
                }
              />
            )}
          />
        </Box>
      ),
    },
    {
      name: 'Action',
      width: '3.75rem',
      cell: (_, index) => (
        <IconButton disabled={formik.values.branches.length === 1} onClick={() => handleRemoveRow(index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts/modes-of-payment" />
        <HeadTitle>{t(id ? 'Update Mode of Payment' : 'Add Mode of Payment')}</HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} lg={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('Detail')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Mode"
                    focused
                    name="mode"
                    size="small"
                    InputLabelProps={{
                      shrink: true,
                    }}
                    fullWidth
                    value={formik.values.mode}
                    onChange={formik.handleChange}
                    error={formik.touched.mode && Boolean(formik.errors.mode)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth focused>
                    <InputLabel id="type-label">Type</InputLabel>
                    <Select
                      labelId="type-label"
                      focused
                      name="type"
                      size="small"
                      value={formik.values.type}
                      onChange={formik.handleChange}
                      error={formik.touched.type && Boolean(formik.errors.type)}
                      label="Type"
                    >
                      <MenuItem value="Cash">Cash</MenuItem>
                      <MenuItem value="Bank">Bank</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomSwitch
                    labelJSX={<Box mb={0.25}>Enabled</Box>}
                    value={formik.values.enable_status}
                    onChange={() => formik.setFieldValue('enable_status', !formik.values.enable_status)}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('Commission Account')}</HeadTitle>
                  </TitleWrapper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    options={chartAccountsDropdown || []}
                    getOptionSelected={(option, value) => option?.id === value?.id}
                    fullWidth
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => nameValue(option)}
                    value={formik?.values?.charge_account_id || null}
                    onChange={(event, newValue) => handleChargeAccountChange(newValue)}
                    renderInput={(params) => (
                      <TextField {...params} label="Account" focused variant="outlined" size="small" />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6} display="flex">
                  <Box
                    sx={{
                      width: '100%',
                      '.MuiTextField-root': {
                        width: '100%',
                      },
                      '.MuiOutlinedInput-root fieldset': {
                        borderRadius: '4px 0 0 4px !important',
                      },
                    }}
                  >
                    <TextField
                      label={`Commission ${formik.values.charges_type === '%' ? '(%)' : '(AMT)'}`}
                      name="apply_charges"
                      disabled={!formik?.values?.charge_account_id}
                      focused
                      size="small"
                      type="number"
                      value={formik.values.apply_charges}
                      onChange={formik.handleChange}
                      error={Boolean(formik.touched.apply_charges && formik.errors.apply_charges)}
                      helperText={formik.touched.apply_charges && formik.errors.apply_charges}
                    />
                  </Box>
                  <Box
                    sx={{
                      // width: '25%',
                      '.MuiOutlinedInput-notchedOutline': {
                        borderRadius: '0 4px 4px 0 !important',
                      },
                    }}
                  >
                    <Select
                      labelId="charges_type-label"
                      name="charges_type"
                      disabled={!formik?.values?.charge_account_id}
                      focused
                      size="small"
                      value={formik.values.charges_type}
                      onChange={formik.handleChange}
                    >
                      {['%', 'AMT'].map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    options={branchTaxList || []}
                    getOptionSelected={(option, value) => option?.id === value?.id}
                    fullWidth
                    disabled={!formik?.values?.charge_account_id}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option?.description || ''}
                    value={formik?.values?.tax_id || null}
                    onChange={(event, newValue) => {
                      formik.setFieldValue(`tax_id`, newValue);
                    }}
                    onOpen={() => handleOpenVatDropdown()}
                    renderInput={(params) => (
                      <TextField {...params} label={t('Vat Tax On Commission')} focused variant="outlined" size="small" />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    options={chartAccountsDropdown || []}
                    getOptionSelected={(option, value) => option?.id === value?.id}
                    fullWidth
                    disabled={!formik?.values?.charge_account_id}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => nameValue(option)}
                    value={formik?.values?.tax_account_id || null}
                    onChange={(event, newValue) => {
                      formik.setFieldValue(`tax_account_id`, newValue);
                    }}
                    renderInput={(params) => (
                      <TextField {...params} label="Vat Tax Account" focused variant="outlined" size="small" />
                    )}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <StyledDataTable
                title=""
                columns={tableColumns}
                data={formik?.values?.branches || []}
                direction="auto"
                responsive
                progressPending={loading}
                progressComponent={<LinearIndeterminate />}
                subHeaderAlign="right"
                subHeaderWrap
                fixedHeader
                highlightOnHover
                pointerOnHover
              />
              <Box sx={{ mt: 2 }}>
                <Button
                  type="button"
                  variant="outlined"
                  color="primary"
                  onClick={handleAddRow}
                  size="small"
                  startIcon={<AddIcon sx={{ fontSize: '1.25rem' }} />}
                >
                  Row
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} display={'flex'}>
              <Button
                sx={{ ml: 'auto', mr: '.5rem' }}
                variant="outlined"
                onClick={() => formik.resetForm()}
                color="primary"
                type="button"
              >
                Cancel
              </Button>
              <Button variant="contained" type="submit" color="primary">
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AddUpdatePaymentMode;
