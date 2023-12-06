import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import {
  TableContainer,
  Table,
  TableHead,
  Chip,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Autocomplete,
  Button,
  Select,
  MenuItem,
  IconButton,
  Paper,
  Typography,
  Checkbox,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';

// functions and helpers importing
import { accountTableStyle } from 'src/features/accounts/styles';
import { hideShowTableColumns } from '../config/JournalSlice';
import { getAllCostCenter, getChartOfAccounts, getPartyBySearch, getDimensionBySearch } from '../config/JournalApi';

// custom component importing
import MuiDialog from 'src/components/form/MuiDialog';
const EntryTable = ({ formikMain }) => {
  const [open, setOpen] = useState(false);
  const {
    tableColumns: { account, credit, description, debit, costCenter, party, dimension },
    accountsList,
    costCenterList,
    parties,
    dimensions,
  } = useSelector((state) => state.JournalSlice);

  const { userData } = useSelector((state) => state.AuthSlice);
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        account: Yup.object().required('Account is required'),
        credit: Yup.number()
          .typeError('Credit must be a number')
          .positive('Credit must be positive')
          .max(999999.99, 'Credit must be less than 999999.99')
          .required('Credit is required'), // Updated to make credit required
        debit: Yup.number()
          .typeError('Debit must be a number')
          .positive('Debit must be positive')
          .max(999999.99, 'Debit must be less than 999999.99')
          .required('Debit is required'), // Updated to make debit required
        description: Yup.string().required('Description is required'),
        partyType: Yup.string().required('Party Type is required'),
        party: Yup.object().required('Party is required'),
        costCenter: Yup.object().required('Cost Center is required'),
        dimensionType: Yup.string().required('Day Mention Type is required'),
        dimensions: Yup.object().required('Day Mention Value is required'),
      })
    ),
  });

  const formik = useFormik({
    initialValues: {
      rows: [
        {
          account: null,
          credit: '',
          debit: '',
          description: '',
          partyType: '',
          party: null,
          costCenter: null,
          dimensionType: '',
          dimensions: null,
        },
      ],
      totalCredit: 0, // Initial value for totalCredit
      totalDebit: 0, // Initial value for totalDebit
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (formikMain.isValid) {
        // Handle form submission
        // console.log(values);
      }
      // Handle form submission
    },
  });

  // custom functions
  const handleAddRow = () => {
    formik.setFieldValue('rows', [
      ...formik.values.rows,
      {
        account: null,
        credit: '',
        debit: '',
        description: '',
        partyType: '',
        party: null,
        costCenter: null,
        dimensionType: '',
        dimensions: null,
      },
    ]);
  };

  const handleRemoveRow = (index) => {
    const updatedRows = [...formik.values.rows];
    updatedRows.splice(index, 1);
    formik.setFieldValue('rows', updatedRows);
  };
  const calculateTotals = () => {
    let totalCredit = 0;
    let totalDebit = 0;

    formik.values.rows.forEach((row) => {
      totalCredit += row.credit ? parseFloat(row.credit) : 0;
      totalDebit += row.debit ? parseFloat(row.debit) : 0;
    });

    return { totalCredit, totalDebit };
  };

  const handleCalculateTotals = () => {
    const { totalCredit, totalDebit } = calculateTotals();

    formik.setFieldValue('totalCredit', totalCredit);
    formik.setFieldValue('totalDebit', totalDebit);

    const difference = totalCredit - totalDebit;

    if (difference !== 0) {
      console.log('Warning: Credits and debits do not match!');
    }
  };

  // hooks and life cycles
  useEffect(() => {
    formik.resetForm();
  }, [formikMain.values.business_unit_id]);
  useEffect(() => {
    handleCalculateTotals();
  }, [formik.values.rows]);

  useEffect(() => {
    dispatch(getAllCostCenter());
    dispatch(
      getChartOfAccounts({
        start_point: 0,
        limit: 100,
        search: '',
      })
    );
  }, []);

  return (
    <>
      <form onSubmit={formik.handleSubmit} style={{ marginTop: '1rem' }}>
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>No</TableCell>
                  {account && <TableCell style={{ width: '31.25rem', padding: '0' }}>Account</TableCell>}
                  {credit && <TableCell style={{ width: '12.5rem', padding: '0' }}>Credit</TableCell>}
                  {debit && <TableCell style={{ width: '12.5rem', padding: '0' }}>Debit</TableCell>}
                  {description && <TableCell style={{ width: '37.5rem', padding: '0' }}>Description</TableCell>}
                  {party && <TableCell style={{ width: '12.5rem', padding: '0' }}>Party Type</TableCell>}
                  {party && <TableCell style={{ width: '31.25rem', padding: '0' }}>Party</TableCell>}
                  {costCenter && <TableCell style={{ width: '31.25rem', padding: '0' }}>Cost Center</TableCell>}
                  {dimension && <TableCell style={{ width: '12.5rem', padding: '0' }}>Dimension Type</TableCell>}
                  {dimension && <TableCell style={{ width: '37.5rem', padding: '0' }}>Dimension</TableCell>}
                  <TableCell>
                    <IconButton
                      onClick={() => {
                        setOpen(!open);
                      }}
                    >
                      <SettingsIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {formik.values.rows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ fontWeight: 'bold' }} align="center">
                      {index + 1}
                    </TableCell>
                    {account && (
                      <TableCell
                        style={{
                          width: '600px',
                          padding: '.25rem .25rem 0 .25rem',
                        }}
                      >
                        <Autocomplete
                          options={accountsList}
                          getOptionLabel={(option) => `${option?.account_code} - ${option?.english_name}`}
                          value={row.account}
                          onChange={(_, newValue) => formik.setFieldValue(`rows[${index}].account`, newValue)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              variant="outlined"
                              size="small"
                              error={
                                formik.touched.rows?.[index]?.account && Boolean(formik.errors.rows?.[index]?.account)
                              }
                            />
                          )}
                        />
                      </TableCell>
                    )}
                    {credit && (
                      <TableCell width={900} style={{ width: '12.5rem', padding: '.25em' }}>
                        <TextField
                          name={`rows[${index}].credit`}
                          variant="outlined"
                          fullWidth
                          size="small"
                          type="number"
                          InputLabelProps={{
                            shrink: true,
                          }}
                          value={row.credit}
                          onChange={(e) => {
                            formik.setFieldValue(`rows[${index}].credit`, e.target.value);
                            if (formik.values.rows[index].debit !== '') {
                              formik.setFieldValue(`rows[${index}].debit`, '');
                            }
                          }}
                          error={formik.touched.rows?.[index]?.credit && Boolean(formik.errors.rows?.[index]?.credit)}
                        />
                      </TableCell>
                    )}
                    {debit && (
                      <TableCell style={{ width: '12.5rem', padding: '.25em' }}>
                        <TextField
                          name={`rows[${index}].debit`}
                          variant="outlined"
                          fullWidth
                          size="small"
                          type="number"
                          value={row.debit}
                          onChange={(e) => {
                            formik.setFieldValue(`rows[${index}].debit`, e.target.value);
                            if (formik.values.rows[index].credit !== '') {
                              formik.setFieldValue(`rows[${index}].credit`, '');
                            }
                          }}
                          error={formik.touched.rows?.[index]?.debit && Boolean(formik.errors.rows?.[index]?.debit)}
                        />
                      </TableCell>
                    )}
                    {description && (
                      <TableCell style={{ width: '600px', padding: '.25em' }}>
                        <TextField
                          name={`rows[${index}].description`}
                          variant="outlined"
                          fullWidth
                          size="small"
                          value={row.description}
                          onChange={(e) => formik.setFieldValue(`rows[${index}].description`, e.target.value)}
                          error={
                            formik.touched.rows?.[index]?.description &&
                            Boolean(formik.errors.rows?.[index]?.description)
                          }
                        />
                      </TableCell>
                    )}
                    {party && (
                      <>
                        <TableCell
                          style={{
                            width: '12.5rem',
                            paddingRight: '0 !important',
                            padding: '.25rem',
                            marginRight: '0 !important',
                          }}
                        >
                          <Select
                            fullWidth
                            error={
                              formik.touched.rows?.[index]?.partyType && Boolean(formik.errors.rows?.[index]?.partyType)
                            }
                            name={`rows[${index}].partyType`}
                            value={row.partyType}
                            onChange={(e) => {
                              formik.setFieldValue(`rows[${index}].partyType`, e.target.value);
                              if (parties[e.target.value.toLowerCase()].length === 0) {
                                dispatch(getPartyBySearch({ party: e.target.value }));
                              }
                              if (
                                formik.values.rows[index].party &&
                                Object.keys(formik.values.rows[index].party).length > 0
                              ) {
                                formik.setFieldValue(`rows[${index}].party`, null);
                              }
                            }}
                            variant="outlined"
                            size="small"
                          >
                            <MenuItem disabled value="Select Party">
                              Select Party
                            </MenuItem>
                            <MenuItem value="Customer">Customer</MenuItem>
                            <MenuItem value="Vendors">Vendors</MenuItem>
                            <MenuItem value="Employee">Employee</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell
                          style={{
                            width: '37.5rem',
                            padding: '.25rem .25rem 0 .25rem',
                          }}
                        >
                          <Autocomplete
                            options={parties[formik.values.rows[index].partyType.toLowerCase()] || []}
                            getOptionLabel={(option) => option.customer_code + ' - ' + option.name}
                            disabled={formik.values.rows[index].partyType === 'Select Party'}
                            value={row.party}
                            onChange={(_, newValue) => formik.setFieldValue(`rows[${index}].party`, newValue)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="outlined"
                                size="small"
                                error={
                                  formik.touched.rows?.[index]?.party && Boolean(formik.errors.rows?.[index]?.party)
                                }
                              />
                            )}
                          />
                        </TableCell>
                      </>
                    )}
                    {costCenter && (
                      <TableCell
                        style={{
                          width: '37.5rem',
                          padding: '.25rem .25rem 0 .25rem',
                        }}
                      >
                        <Autocomplete
                          options={costCenterList}
                          getOptionLabel={(option) => `${option?.cost_center_name}`}
                          value={row.costCenter}
                          onChange={(_, newValue) => formik.setFieldValue(`rows[${index}].costCenter`, newValue)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              variant="outlined"
                              size="small"
                              error={
                                formik.touched.rows?.[index]?.costCenter &&
                                Boolean(formik.errors.rows?.[index]?.costCenter)
                              }
                            />
                          )}
                        />
                      </TableCell>
                    )}
                    {dimension && (
                      <>
                        <TableCell
                          style={{
                            width: '12.5rem',
                            padding: '.25rem .25rem 0 .25rem',
                          }}
                        >
                          <Select
                            error={
                              formik.touched.rows?.[index]?.dimensionType &&
                              Boolean(formik.errors.rows?.[index]?.dimensionType)
                            }
                            name={`rows[${index}].dimensionType`}
                            value={row.dimensionType}
                            onChange={(e) => {
                              formik.setFieldValue(`rows[${index}].dimensionType`, e.target.value);
                              if (dimensions[e.target.value.toLowerCase()].length === 0) {
                                dispatch(
                                  getDimensionBySearch({
                                    dimensionType: e.target.value,
                                    search: userData.default_login_business_unit_id,
                                  })
                                );
                              }
                              if (
                                formik.values.rows[index].dimensions &&
                                Object.keys(formik.values.rows[index].dimensions).length > 0
                              ) {
                                formik.setFieldValue(`rows[${index}].dimensions`, null);
                              }
                            }}
                            variant="outlined"
                            fullWidth
                            size="small"
                          >
                            <MenuItem disabled value="Select Dimension">
                              Select Dimension
                            </MenuItem>
                            <MenuItem value="Department">Department</MenuItem>
                            <MenuItem value="Location">Location</MenuItem>
                            <MenuItem value="Project">Project</MenuItem>
                            <MenuItem value="Employee">Employee</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell
                          style={{
                            width: '12.5rem',
                            padding: '.25rem .25rem 0 .25rem',
                          }}
                        >
                          <Autocomplete
                            options={dimensions[formik.values.rows[index].dimensionType.toLowerCase()] || []}
                            getOptionLabel={(option) => option.code + ' - ' + option.name}
                            value={row.dimensions}
                            disabled={formik.values.rows[index].dimensionType === 'Select Dimension'}
                            onChange={(_, newValue) => formik.setFieldValue(`rows[${index}].dimensions`, newValue)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                variant="outlined"
                                size="small"
                                error={
                                  formik.touched.rows?.[index]?.dimensions &&
                                  Boolean(formik.errors.rows?.[index]?.dimensions)
                                }
                              />
                            )}
                          />
                        </TableCell>
                      </>
                    )}
                    <TableCell>
                      <IconButton onClick={() => handleRemoveRow(index)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
          <Button
            type="button"
            variant="outlined"
            color="primary"
            onClick={handleAddRow}
            size="small"
            sx={{ mt: '1rem' }}
          >
            <AddIcon sx={{ fontSize: '1.25rem' }} /> Add Row
          </Button>
          <Box display={'flex'}>
            <Typography variant="body1" fontWeight={'bold'}>
              Total Credit :{' '}
              <Chip
                sx={{
                  color: 'rgb(17, 141, 87)',
                  bgColor: 'rgba(34, 197, 94, 0.16)',
                  borderRadius: '0.3rem',
                }}
                label={formik.values.totalCredit.toFixed(2)}
              />
            </Typography>
            <Typography variant="body1" fontWeight={'bold'} ml={3}>
              Total Debit :{' '}
              <Chip
                sx={{
                  color: 'rgb(17, 141, 87)',
                  bgColor: 'rgba(34, 197, 94, 0.16)',
                  borderRadius: '0.3rem',
                }}
                label={formik.values.totalDebit.toFixed(2)}
              />
            </Typography>
          </Box>
        </Box>
        <Box width={'100%'} display={'flex'}>
          <Button
            type="submit"
            onClick={() => {
              formikMain.submitForm();
            }}
            variant="contained"
            color="primary"
            sx={{ mt: '2rem', ml: 'auto' }}
          >
            Save Entry
          </Button>
        </Box>
      </form>

      {/* column hide show dialog is here */}
      <MuiDialog
        open={open}
        title="Manage Table Columns"
        close={() => {
          setOpen(!open);
        }}
        size="xs"
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Account</Typography>
          <Checkbox
            checked={account}
            disabled={true}
            onChange={() => {
              dispatch(hideShowTableColumns('account'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Credit</Typography>
          <Checkbox
            checked={credit}
            disabled={true}
            onChange={() => {
              dispatch(hideShowTableColumns('credit'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Debit</Typography>
          <Checkbox
            checked={debit}
            disabled={true}
            onChange={() => {
              dispatch(hideShowTableColumns('debit'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Description</Typography>
          <Checkbox
            checked={description}
            onChange={() => {
              dispatch(hideShowTableColumns('description'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Party Types & parties</Typography>
          <Checkbox
            checked={party}
            onChange={() => {
              dispatch(hideShowTableColumns('party'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Cost Center</Typography>
          <Checkbox
            checked={costCenter}
            onChange={() => {
              dispatch(hideShowTableColumns('costCenter'));
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Dimension Types & Dimensions</Typography>
          <Checkbox
            checked={dimension}
            onChange={() => {
              dispatch(hideShowTableColumns('dimension'));
            }}
          />
        </Box>
      </MuiDialog>
    </>
  );
};

export default EntryTable;
