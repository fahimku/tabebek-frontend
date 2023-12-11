import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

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
import { hideShowTableColumns, resetReduxSlice } from '../config/JournalSlice';
import {
  getAllCostCenter,
  addJournal,
  updateJournal,
  getChartOfAccounts,
  getPartyBySearch,
  getDimensionBySearch,
} from '../config/JournalApi';

// custom component importing
import MuiDialog from 'src/components/form/MuiDialog';
const EntryTable = ({ formikMain, isAdd }) => {
  const [open, setOpen] = useState(false);
  const [isClosePage, setIsClosePage] = useState(false);
  const [clmn, setClmn] = useState(1);
  const { id } = useParams();

  const { accountsList, costCenterList, parties, dimensions, editJournalData } = useSelector(
    (state) => state.JournalSlice
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        account: Yup.object().required('Account is required'),
        credit: Yup.number()
          .typeError('Credit must be a number')
          .positive('Credit must be positive')
          .max(999999.99, 'Credit must be less than 999999.99')
          .test('eitherRequired', 'Either Debit or Credit is required', function (value) {
            const debit = this.parent.debit;

            if (debit === undefined || debit === '') {
              return value !== undefined && value !== '';
            }

            return true;
          }),
        debit: Yup.number()
          .typeError('Debit must be a number')
          .positive('Debit must be positive')
          .max(999999.99, 'Debit must be less than 999999.99')
          .test('eitherRequired', 'Either Debit or Credit is required', function (value) {
            const credit = this.parent.credit;

            if (credit === undefined || credit === '') {
              return value !== undefined && value !== '';
            }

            return true;
          }),
        description: Yup.string(),
        partyType: Yup.string(),
        party: Yup.object().nullable(),
        costCenter: Yup.object().nullable(),
        dimensionType: Yup.string(),
        comment: Yup.string(),
        dimensions: Yup.object().nullable(),
      })
    ),
    totalCredit: Yup.number(),
    totalDebit: Yup.number(),
    comment: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      rows: isAdd
        ? [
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
          ]
        : [],
      totalCredit: 0,
      totalDebit: 0,
      comment: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (Number(values.totalCredit) !== Number(values.totalDebit)) {
        return toast.warning("Credit and Debit aren't equal!");
      }
      if (formikMain.isValid) {
        const obj = {
          ...(!isAdd && { id }),
          business_unit_id: formikMain.values.business_unit_id.id || '',
          posting_date: formikMain.values.create_date || '',
          reference_number: formikMain.values.reference_number || '',
          remark: formikMain.values.remark || '',
          debit: values.totalDebit || 0,
          credit: values.totalDebit || 0,
          difference: 0,
          comment: values.comment || '',
          activity_log: '',
          items: values.rows.map((itm) => {
            return {
              account_id: itm?.account.id || '',
              debit: itm?.debit || 0,
              credit: itm?.credit || 0,
              description: itm?.description || '',
              party_type: itm?.partyType || '',
              party_id: itm?.party?.id || '',
              cost_center_id: itm?.costCenter?.id || '',
              dimension_type: itm?.dimensionType || '',
              dimension_id: itm?.dimensions?.id || '',
            };
          }),
        };

        dispatch(isAdd ? addJournal(obj) : updateJournal(obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (isClosePage) {
                navigate('/accounts/journal-entry/');
              }
              formik.resetForm();
            }
          });
      }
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
        partyType: 'Select Party',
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

    // if (difference !== 0) {
    //   console.log('Warning: Credits and debits do not match!');
    //   return true;
    // }
  };

  // hooks and life cycles
  useEffect(() => {
    formik.resetForm();
    dispatch(resetReduxSlice());
  }, [formikMain.values.business_unit_id]);
  useEffect(() => {
    handleCalculateTotals();
  }, [formik.values.rows]);

  useEffect(() => {
    // tableColumns: { account, credit, description, debit, costCenter, party, dimension },

    dispatch(getAllCostCenter());
    dispatch(
      getChartOfAccounts({
        start_point: 0,
        limit: 100,
        search: '',
      })
    ).then(() => {
      if (editJournalData !== null) {
        const rows =
          editJournalData.items &&
          editJournalData.items.length > 0 &&
          editJournalData.items.map((val) => {
            return {
              account: val.account_information,
              debit: val.debit === 0 ? '' : val.debit,
              credit: val.credit === 0 ? '' : val.credit,
              description: val.description || '',
              partyType: val.party_type || '',
              party: val.customer_information || null,
              costCenter: val.cost_center_information || null,
              dimensionType: val.dimension_type || '',
              dimensions: val.dimension_id || null,
            };
          });

        formik.setFieldValue('rows', rows);
      }
    });
  }, []);

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('tableColumns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('tableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('tableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  function formatNumber(number) {
    return number.toLocaleString('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  if (!localStorage.getItem('tableColumns')) {
    localStorage.setItem(
      'tableColumns',
      JSON.stringify({
        account: true,
        credit: true,
        description: true,
        debit: true,
        party: true,
        costCenter: false,
        dimension: false,
      })
    );
  }

  const handleDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const rows = Array.from(formik.values.rows);
    const [movedRow] = rows.splice(result.source.index, 1);
    rows.splice(result.destination.index, 0, movedRow);

    formik.setFieldValue('rows', rows);
  };

  return (
    <>
      <form onSubmit={formik.handleSubmit} style={{ marginTop: '1rem' }}>
        <Paper sx={accountTableStyle}>
          {clmn && (
            <TableContainer sx={{ maxHeight: 440 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('account') && (
                      <TableCell style={{ width: '31.25rem', padding: '0' }}>Account</TableCell>
                    )}
                    {isShowColumn('credit') && <TableCell style={{ width: '12.5rem', padding: '0' }}>Credit</TableCell>}
                    {isShowColumn('debit') && <TableCell style={{ width: '12.5rem', padding: '0' }}>Debit</TableCell>}
                    {isShowColumn('description') && (
                      <TableCell style={{ width: '37.5rem', padding: '0' }}>Description</TableCell>
                    )}
                    {isShowColumn('party') && (
                      <TableCell style={{ width: '12.5rem', padding: '0' }}>Party Type</TableCell>
                    )}
                    {isShowColumn('party') && <TableCell style={{ width: '31.25rem', padding: '0' }}>Party</TableCell>}
                    {isShowColumn('costCenter') && (
                      <TableCell style={{ width: '31.25rem', padding: '0' }}>Cost Center</TableCell>
                    )}
                    {isShowColumn('dimension') && (
                      <TableCell style={{ width: '12.5rem', padding: '0' }}>Dimension Type</TableCell>
                    )}
                    {isShowColumn('dimension') && (
                      <TableCell style={{ width: '37.5rem', padding: '0' }}>Dimension</TableCell>
                    )}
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

                <DragDropContext onDragEnd={handleDragEnd}>
                  <Droppable droppableId="rows">
                    {(provided) => (
                      <TableBody ref={provided.innerRef} {...provided.droppableProps}>
                        {formik.values.rows.map((row, index) => (
                          <Draggable key={index} draggableId={index.toString()} index={index}>
                            {(provided) => (
                              <TableRow
                                key={index}
                                hover
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <TableCell
                                  style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                  sx={{ fontWeight: 'bold' }}
                                  align="center"
                                >
                                  {index === 0 ? (
                                    <IconButton>{/* <DragIndicatorIcon fontSize="small" /> */}</IconButton>
                                  ) : null}
                                  {index + 1}
                                </TableCell>
                                {isShowColumn('account') && (
                                  <TableCell
                                    style={{
                                      width: '600px',
                                      padding: '.25rem .25rem 0 .25rem',
                                      outline:
                                        formik.touched.rows?.[index]?.account &&
                                        Boolean(formik.errors.rows?.[index]?.account)
                                          ? `1px solid #d32f2f`
                                          : `0.0625rem solid rgb(231, 231, 231)`,
                                    }}
                                  >
                                    <Autocomplete
                                      options={accountsList}
                                      sx={{
                                        fieldset: {
                                          border: 'none',
                                        },
                                      }}
                                      getOptionLabel={(option) => `${option?.account_code} - ${option?.english_name}`}
                                      value={row.account}
                                      onChange={(_, newValue) =>
                                        formik.setFieldValue(`rows[${index}].account`, newValue)
                                      }
                                      renderInput={(params) => (
                                        <TextField
                                          {...params}
                                          variant="outlined"
                                          size="small"
                                          error={
                                            formik.touched.rows?.[index]?.account &&
                                            Boolean(formik.errors.rows?.[index]?.account)
                                          }
                                        />
                                      )}
                                    />
                                  </TableCell>
                                )}
                                {isShowColumn('debit') && (
                                  <TableCell
                                    style={{
                                      width: '12.5rem',
                                      padding: '.25em',
                                      outline:
                                        formik.touched.rows?.[index]?.debit &&
                                        Boolean(formik.errors.rows?.[index]?.debit)
                                          ? `0.0625rem solid #d32f2f`
                                          : `0.0625rem solid rgb(231, 231, 231)`,
                                    }}
                                  >
                                    <TextField
                                      name={`rows[${index}].debit`}
                                      sx={{
                                        direction: 'rtl',
                                        fieldset: {
                                          border: 'none',
                                        },
                                      }}
                                      variant="outlined"
                                      fullWidth
                                      size="small"
                                      type="number"
                                      value={formatNumber(row.debit)}
                                      onChange={(e) => {
                                        formik.setFieldValue(`rows[${index}].debit`, e.target.value);
                                        if (formik.values.rows[index].credit !== '') {
                                          formik.setFieldValue(`rows[${index}].credit`, '');
                                        }
                                      }}
                                      error={
                                        formik.touched.rows?.[index]?.debit &&
                                        Boolean(formik.errors.rows?.[index]?.debit)
                                      }
                                    />
                                  </TableCell>
                                )}
                                {isShowColumn('credit') && (
                                  <TableCell
                                    width={900}
                                    style={{
                                      width: '12.5rem',
                                      padding: '.25em',
                                      outline:
                                        formik.touched.rows?.[index]?.credit &&
                                        Boolean(formik.errors.rows?.[index]?.credit)
                                          ? `1px solid #d32f2f`
                                          : `0.0625rem solid rgb(231, 231, 231)`,
                                    }}
                                  >
                                    <TextField
                                      name={`rows[${index}].credit`}
                                      variant="outlined"
                                      fullWidth
                                      size="small"
                                      type="number"
                                      sx={{
                                        direction: 'rtl',
                                        fieldset: {
                                          border: 'none',
                                        },
                                      }}
                                      InputLabelProps={{
                                        shrink: true,
                                      }}
                                      value={formatNumber(row.credit)}
                                      onChange={(e) => {
                                        formik.setFieldValue(`rows[${index}].credit`, e.target.value);
                                        if (formik.values.rows[index].debit !== '') {
                                          formik.setFieldValue(`rows[${index}].debit`, '');
                                        }
                                      }}
                                      error={
                                        formik.touched.rows?.[index]?.credit &&
                                        Boolean(formik.errors.rows?.[index]?.credit)
                                      }
                                    />
                                  </TableCell>
                                )}

                                {isShowColumn('description') && (
                                  <TableCell
                                    style={{
                                      width: '600px',
                                      padding: '.25em',
                                      outline: `0.0625rem solid rgb(231, 231, 231)`,
                                    }}
                                  >
                                    <TextField
                                      name={`rows[${index}].description`}
                                      variant="outlined"
                                      fullWidth
                                      size="small"
                                      sx={{
                                        fieldset: {
                                          border: 'none',
                                        },
                                      }}
                                      value={row.description}
                                      onChange={(e) =>
                                        formik.setFieldValue(`rows[${index}].description`, e.target.value)
                                      }
                                      error={
                                        formik.touched.rows?.[index]?.description &&
                                        Boolean(formik.errors.rows?.[index]?.description)
                                      }
                                    />
                                  </TableCell>
                                )}
                                {isShowColumn('party') && (
                                  <>
                                    <TableCell
                                      style={{
                                        width: '12.5rem',
                                        paddingRight: '0 !important',
                                        padding: '.25rem',
                                        marginRight: '0 !important',
                                        outline: `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <Select
                                        fullWidth
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.partyType &&
                                          Boolean(formik.errors.rows?.[index]?.partyType)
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
                                        border: '0.0625rem solid rgb(231, 231, 231)',
                                      }}
                                    >
                                      <Autocomplete
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        options={
                                          (formik?.values?.rows[index]?.partyType &&
                                            parties[formik?.values?.rows[index]?.partyType.toLowerCase()]) ||
                                          []
                                        }
                                        getOptionLabel={(option) => option.customer_code + ' - ' + option.name}
                                        disabled={formik.values.rows[index].partyType === 'Select Party'}
                                        value={row.party}
                                        onChange={(_, newValue) =>
                                          formik.setFieldValue(`rows[${index}].party`, newValue)
                                        }
                                        renderInput={(params) => (
                                          <TextField {...params} variant="outlined" size="small" />
                                        )}
                                      />
                                    </TableCell>
                                  </>
                                )}
                                {isShowColumn('costCenter') && (
                                  <TableCell
                                    style={{
                                      width: '37.5rem',
                                      padding: '.25rem .25rem 0 .25rem',
                                      border: '0.0625rem solid rgb(231, 231, 231)',
                                    }}
                                  >
                                    <Autocomplete
                                      sx={{
                                        fieldset: {
                                          border: 'none',
                                        },
                                      }}
                                      options={costCenterList}
                                      getOptionLabel={(option) => `${option?.cost_center_name}`}
                                      value={row.costCenter}
                                      onChange={(_, newValue) =>
                                        formik.setFieldValue(`rows[${index}].costCenter`, newValue)
                                      }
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
                                {isShowColumn('dimension') && (
                                  <>
                                    <TableCell
                                      style={{
                                        width: '12.5rem',
                                        padding: '.25rem .25rem 0 .25rem',
                                        border: '0.0625rem solid rgb(231, 231, 231)',
                                      }}
                                    >
                                      <Select
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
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
                                                search: formikMain.values.business_unit_id.id,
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
                                        border: '0.125rem solid rgb(231, 231, 231)',
                                      }}
                                    >
                                      <Autocomplete
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        options={
                                          (formik.values.rows[index].dimensionType &&
                                            dimensions[formik.values.rows[index].dimensionType.toLowerCase()]) ||
                                          []
                                        }
                                        getOptionLabel={(option) => option.code + ' - ' + option.name}
                                        value={row.dimensions}
                                        disabled={formik.values.rows[index].dimensionType === 'Select Dimension'}
                                        onChange={(_, newValue) =>
                                          formik.setFieldValue(`rows[${index}].dimensions`, newValue)
                                        }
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
                                <TableCell style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}>
                                  <IconButton
                                    disabled={formik.values.rows && formik.values.rows?.length === 1}
                                    onClick={() => handleRemoveRow(index)}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>

                                {/* Render your table cells as before */}
                              </TableRow>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </TableBody>
                    )}
                  </Droppable>
                </DragDropContext>

                {/* <TableBody>
                  {formik.values.rows.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell
                        style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                        sx={{ fontWeight: 'bold' }}
                        align="center"
                      >
                        {index + 1}
                      </TableCell>
                      {isShowColumn('account') && (
                        <TableCell
                          style={{
                            width: '600px',
                            padding: '.25rem .25rem 0 .25rem',
                            outline:
                              formik.touched.rows?.[index]?.account && Boolean(formik.errors.rows?.[index]?.account)
                                ? `1px solid #d32f2f`
                                : `0.0625rem solid rgb(231, 231, 231)`,
                          }}
                        >
                          <Autocomplete
                            options={accountsList}
                            sx={{
                              fieldset: {
                                border: 'none',
                              },
                            }}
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
                      {isShowColumn('debit') && (
                        <TableCell
                          style={{
                            width: '12.5rem',
                            padding: '.25em',
                            outline:
                              formik.touched.rows?.[index]?.debit && Boolean(formik.errors.rows?.[index]?.debit)
                                ? `0.0625rem solid #d32f2f`
                                : `0.0625rem solid rgb(231, 231, 231)`,
                          }}
                        >
                          <TextField
                            name={`rows[${index}].debit`}
                            sx={{
                              direction: 'rtl',
                              fieldset: {
                                border: 'none',
                              },
                            }}
                            variant="outlined"
                            fullWidth
                            size="small"
                            type="number"
                            value={formatNumber(row.debit)}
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
                      {isShowColumn('credit') && (
                        <TableCell
                          width={900}
                          style={{
                            width: '12.5rem',
                            padding: '.25em',
                            outline:
                              formik.touched.rows?.[index]?.credit && Boolean(formik.errors.rows?.[index]?.credit)
                                ? `1px solid #d32f2f`
                                : `0.0625rem solid rgb(231, 231, 231)`,
                          }}
                        >
                          <TextField
                            name={`rows[${index}].credit`}
                            variant="outlined"
                            fullWidth
                            size="small"
                            type="number"
                            sx={{
                              direction: 'rtl',
                              fieldset: {
                                border: 'none',
                              },
                            }}
                            InputLabelProps={{
                              shrink: true,
                            }}
                            value={formatNumber(row.credit)}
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

                      {isShowColumn('description') && (
                        <TableCell
                          style={{
                            width: '600px',
                            padding: '.25em',
                            outline: `0.0625rem solid rgb(231, 231, 231)`,
                          }}
                        >
                          <TextField
                            name={`rows[${index}].description`}
                            variant="outlined"
                            fullWidth
                            size="small"
                            sx={{
                              fieldset: {
                                border: 'none',
                              },
                            }}
                            value={row.description}
                            onChange={(e) => formik.setFieldValue(`rows[${index}].description`, e.target.value)}
                            error={
                              formik.touched.rows?.[index]?.description &&
                              Boolean(formik.errors.rows?.[index]?.description)
                            }
                          />
                        </TableCell>
                      )}
                      {isShowColumn('party') && (
                        <>
                          <TableCell
                            style={{
                              width: '12.5rem',
                              paddingRight: '0 !important',
                              padding: '.25rem',
                              marginRight: '0 !important',
                              outline: `0.0625rem solid rgb(231, 231, 231)`,
                            }}
                          >
                            <Select
                              fullWidth
                              sx={{
                                fieldset: {
                                  border: 'none',
                                },
                              }}
                              error={
                                formik.touched.rows?.[index]?.partyType &&
                                Boolean(formik.errors.rows?.[index]?.partyType)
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
                              border: '0.0625rem solid rgb(231, 231, 231)',
                            }}
                          >
                            <Autocomplete
                              sx={{
                                fieldset: {
                                  border: 'none',
                                },
                              }}
                              options={
                                (formik?.values?.rows[index]?.partyType &&
                                  parties[formik?.values?.rows[index]?.partyType.toLowerCase()]) ||
                                []
                              }
                              getOptionLabel={(option) => option.customer_code + ' - ' + option.name}
                              disabled={formik.values.rows[index].partyType === 'Select Party'}
                              value={row.party}
                              onChange={(_, newValue) => formik.setFieldValue(`rows[${index}].party`, newValue)}
                              renderInput={(params) => <TextField {...params} variant="outlined" size="small" />}
                            />
                          </TableCell>
                        </>
                      )}
                      {isShowColumn('costCenter') && (
                        <TableCell
                          style={{
                            width: '37.5rem',
                            padding: '.25rem .25rem 0 .25rem',
                            border: '0.0625rem solid rgb(231, 231, 231)',
                          }}
                        >
                          <Autocomplete
                            sx={{
                              fieldset: {
                                border: 'none',
                              },
                            }}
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
                      {isShowColumn('dimension') && (
                        <>
                          <TableCell
                            style={{
                              width: '12.5rem',
                              padding: '.25rem .25rem 0 .25rem',
                              border: '0.0625rem solid rgb(231, 231, 231)',
                            }}
                          >
                            <Select
                              sx={{
                                fieldset: {
                                  border: 'none',
                                },
                              }}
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
                                      search: formikMain.values.business_unit_id.id,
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
                              border: '0.125rem solid rgb(231, 231, 231)',
                            }}
                          >
                            <Autocomplete
                              sx={{
                                fieldset: {
                                  border: 'none',
                                },
                              }}
                              options={
                                (formik.values.rows[index].dimensionType &&
                                  dimensions[formik.values.rows[index].dimensionType.toLowerCase()]) ||
                                []
                              }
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
                      <TableCell style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}>
                        <IconButton
                          disabled={formik.values.rows && formik.values.rows?.length === 1}
                          onClick={() => handleRemoveRow(index)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody> */}
              </Table>
            </TableContainer>
          )}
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
                label={formatNumber(formik.values.totalCredit)}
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
                label={formatNumber(formik.values.totalDebit)}
              />
            </Typography>
          </Box>
        </Box>
        <Box mt={4}>
          <TextField
            name={'comment'}
            label="Add Comment"
            variant="outlined"
            fullWidth
            size="small"
            type="text"
            multiline
            rows={3}
            InputLabelProps={{
              shrink: true,
            }}
            value={formik.values.comment}
            onChange={formik.handleChange}
          />
        </Box>
        <Box width={'100%'} display={'flex'}>
          <Button
            type="submit"
            onClick={() => {
              setIsClosePage(true);
              formikMain.submitForm();
            }}
            variant="outlined"
            color="primary"
            sx={{ mt: '2rem', ml: 'auto' }}
          >
            Draft Entry & Close
          </Button>
          <Button
            type="submit"
            onClick={() => {
              formikMain.submitForm();
            }}
            variant="contained"
            color="primary"
            sx={{ mt: '2rem', ml: '1rem' }}
          >
            Draft Entry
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
            checked={isShowColumn('account')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('account');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Credit</Typography>
          <Checkbox
            checked={isShowColumn('credit')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('credit');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Debit</Typography>
          <Checkbox
            checked={isShowColumn('debit')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('debit');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Description</Typography>
          <Checkbox
            checked={isShowColumn('description')}
            onChange={() => {
              hideShowTableColumns('description');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Party Types & parties</Typography>
          <Checkbox
            checked={isShowColumn('party')}
            onChange={() => {
              hideShowTableColumns('party');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Cost Center</Typography>
          <Checkbox
            checked={isShowColumn('costCenter')}
            onChange={() => {
              hideShowTableColumns('costCenter');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Dimension Types & Dimensions</Typography>
          <Checkbox
            checked={isShowColumn('dimension')}
            onChange={() => {
              hideShowTableColumns('dimension');
            }}
          />
        </Box>
      </MuiDialog>
    </>
  );
};

export default EntryTable;
