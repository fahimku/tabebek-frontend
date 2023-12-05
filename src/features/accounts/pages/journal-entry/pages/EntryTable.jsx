import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  TableContainer,
  Table,
  TableHead,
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
import { useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import { accountTableStyle } from 'src/features/accounts/styles';
import { hideShowTableColumns } from '../config/JournalSlice';
import MuiDialog from 'src/components/form/MuiDialog';

const EntryTable = () => {
  const [open, setOpen] = useState(false);
  const {
    tableColumns: { account, credit, description, debit, costCenter, party, dimension },
  } = useSelector((state) => state.JournalSlice);

  const validationSchema = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        account: Yup.object().required('Account is required'),
        credit: Yup.number()
          .typeError('Credit must be a number')
          .positive('Credit must be positive')
          .max(999999.99, 'Credit must be less than 999999.99'),
        debit: Yup.number()
          .typeError('Debit must be a number')
          .positive('Debit must be positive')
          .max(999999.99, 'Debit must be less than 999999.99'),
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
          partyType: 'select',
          party: null,
          costCenter: null,
          dimensionType: 'Select Dimension',
          dimensions: null,
        },
      ],
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Handle form submission
      console.log(values);
    },
  });

  const handleAddRow = () => {
    formik.setFieldValue('rows', [
      ...formik.values.rows,
      {
        account: null,
        credit: '',
        debit: '',
        description: '',
        partyType: 'select',
        party: null,
        costCenter: null,
        dimensionType: 'Select Dimension',
        dimensions: null,
      },
    ]);
  };

  const handleRemoveRow = (index) => {
    const updatedRows = [...formik.values.rows];
    updatedRows.splice(index, 1);
    formik.setFieldValue('rows', updatedRows);
  };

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
                          options={['Account 1', 'Account 2', 'Account 3']}
                          getOptionLabel={(option) => option}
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
                              helperText={formik.touched.rows?.[index]?.account && formik.errors.rows?.[index]?.account}
                            />
                          )}
                        />
                      </TableCell>
                    )}
                    {credit && (
                      <TableCell width={900} style={{ width: '12.5rem', padding: '.25em' }}>
                        <TextField
                          name={`rows[${index}].credit`}
                          // label="Credit"
                          variant="outlined"
                          fullWidth
                          size="small"
                          type="number"
                          InputLabelProps={{
                            shrink: true,
                          }}
                          value={row.credit}
                          onChange={(e) => formik.setFieldValue(`rows[${index}].credit`, e.target.value)}
                          error={formik.touched.rows?.[index]?.credit && Boolean(formik.errors.rows?.[index]?.credit)}
                          helperText={formik.touched.rows?.[index]?.credit && formik.errors.rows?.[index]?.credit}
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
                          onChange={(e) => formik.setFieldValue(`rows[${index}].debit`, e.target.value)}
                          error={formik.touched.rows?.[index]?.debit && Boolean(formik.errors.rows?.[index]?.debit)}
                          helperText={formik.touched.rows?.[index]?.debit && formik.errors.rows?.[index]?.debit}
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
                          helperText={
                            formik.touched.rows?.[index]?.description && formik.errors.rows?.[index]?.description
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
                            name={`rows[${index}].partyType`}
                            value={row.partyType}
                            onChange={(e) => {
                              formik.setFieldValue(`rows[${index}].partyType`, e.target.value);
                            }}
                            variant="outlined"
                            size="small"
                          >
                            <MenuItem value="select">Select Option</MenuItem>
                            <MenuItem value="customer">Customer</MenuItem>
                            <MenuItem value="vendors">Vendors</MenuItem>
                            <MenuItem value="employee">Employee</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell
                          style={{
                            width: '600px',
                            padding: '.25rem .25rem 0 .25rem',
                          }}
                        >
                          <Autocomplete
                            options={['Party 1', 'Party 2', 'Party 3']}
                            getOptionLabel={(option) => option}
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
                                helperText={formik.touched.rows?.[index]?.party && formik.errors.rows?.[index]?.party}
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
                          options={['Cost Center 1', 'Cost Center 2', 'Cost Center 3']}
                          getOptionLabel={(option) => option}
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
                              helperText={
                                formik.touched.rows?.[index]?.costCenter && formik.errors.rows?.[index]?.costCenter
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
                            name={`rows[${index}].dimensionType`}
                            value={row.dimensionType}
                            onChange={(e) => formik.setFieldValue(`rows[${index}].dimensionType`, e.target.value)}
                            variant="outlined"
                            fullWidth
                            size="small"
                          >
                            <MenuItem value="Select Dimension">Select Dimension</MenuItem>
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
                            options={['Value 1', 'Value 2', 'Value 3']}
                            getOptionLabel={(option) => option}
                            value={row.dimensions}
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
                                helperText={
                                  formik.touched.rows?.[index]?.dimensions && formik.errors.rows?.[index]?.dimensions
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
        {/* <Button type="submit" variant="contained" color="primary" size="small">
        Submit
      </Button> */}
      </form>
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
          <Checkbox value={false} />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Credit</Typography>
          <Checkbox value={false} defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Debit</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Description</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Party Type</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Party</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Cost Center</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Dimension Type</Typography>
          <Checkbox defaultChecked />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Dimension</Typography>
          <Checkbox defaultChecked />
        </Box>
      </MuiDialog>
    </>
  );
};

export default EntryTable;
