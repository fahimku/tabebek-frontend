import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { toast } from 'react-toastify';
import { t } from 'i18next';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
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
import { resetReduxSlice } from '../config/JournalSlice';
import {
  getAllCostCenter,
  addJournal,
  updateJournal,
  getChartOfAccounts,
  getPartyBySearch,
  approveJournal,
  getDimensionBySearch,
} from '../config/JournalApi';

// custom component importing
import MuiDialog from 'src/components/form/MuiDialog';
import LogsComponent from './LogsComponent';
import MuiModal from 'src/components/ui/MuiModal';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';

const EntryTable = ({ formikMain, isAdd, isDraft, setIsDraft, editJournalData, codeGenerate }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isClone, row } = location.state || {}; // Destructure the state
  const { id } = useParams();
  const { accountsList, costCenterList, parties, dimensions } = useSelector((state) => state.JournalSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const [open, setOpen] = useState(false);
  const [isClosePage, setIsClosePage] = useState(false);
  const [clmn, setClmn] = useState(1);
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik.values.rows];
      updatedRows.splice(actionIndex, 1);
      formik.setFieldValue('rows', updatedRows);
      setIsDraft(true);
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  const validationSchema = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        account: Yup.object().required('Account is required'),
        credit: Yup.number()
          .typeError('Credit must be a number')
          .positive('Credit must be positive')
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
          .test('eitherRequired', 'Either Debit or Credit is required', function (value) {
            const credit = this.parent.credit;

            if (credit === undefined || credit === '') {
              return value !== undefined && value !== '';
            }

            return true;
          }),
        description: Yup.string(),
        partyType: Yup.string(),
        party: Yup.object()
          .nullable()
          .test('partyRequired', 'Party is required when Party Type is selected', function (value) {
            const partyType = this.parent.partyType;

            if (partyType !== 'none' && !value) {
              return false; // Fail validation if partyType is selected and party is not provided
            }

            return true;
          }),
        costCenter: Yup.object().nullable(),
        comment: Yup.string(),
        dimensionType: Yup.string(),
        dimensions: Yup.object()
          .nullable()
          .test('dimensionsRequired', 'dimensions is required when dimension Type is selected', function (value) {
            const dimensionType = this.parent.dimensionType;

            if (dimensionType !== 'none' && !value) {
              return false; // Fail validation if dimensionType is selected and dimensions is not provided
            }

            return true;
          }),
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
              partyType: 'none',
              party: null,
              costCenter: null,
              dimensionType: 'none',
              dimensions: null,
            },
            {
              account: null,
              credit: '',
              debit: '',
              description: '',
              partyType: 'none',
              party: null,
              costCenter: null,
              dimensionType: 'none',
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

      console.log('helo', formikMain.isValid, formikMain);

      if (formikMain.isValid) {
        const obj = {
          ...(!isAdd && { id }),
          business_unit_id: formikMain.values.business_unit_id.id || '',
          posting_date: formikMain.values.create_date || '',
          posting_time: formikMain.values.create_time || '',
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
              party_type: !itm?.partyType || itm?.partyType === 'none' ? '' : itm?.partyType,
              party_id: itm?.party?.id || '',
              cost_center_id: itm?.costCenter?.id || '',
              dimension_type: !itm?.dimensionType || itm?.dimensionType === 'none' ? '' : itm?.dimensionType,
              dimension_id: itm?.dimensions?.id || '',
            };
          }),
        };

        dispatch(
          isAdd
            ? addJournal(obj)
            : isDraft
              ? updateJournal(obj)
              : approveJournal({
                  journal_entry_id: [id],
                })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (isClosePage) {
                navigate('/accounts/journal-entry/');
              }
              formik.resetForm();
              formikMain.resetForm();
              dispatch(codeGenerate()).then((data) => {
                if (data.payload.data.success) {
                  formikMain.setFieldValue('journal_number', data.payload.data.data.code);
                }

                formikMain.setFieldValue(
                  'business_unit_id',
                  (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]) || null
                );
              });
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
        partyType: 'none',
        party: null,
        costCenter: null,
        dimensionType: 'none',
        dimensions: null,
      },
    ]);
    setIsDraft(true);
  };
  const handleRemoveRow = (index) => {
    const { account, credit, debit, description, partyType, party, costCenter, dimensionType, dimensions } =
      formik.values.rows[index];

    if (
      account === null &&
      credit === '' &&
      debit === '' &&
      description === '' &&
      partyType === 'none' &&
      party === null &&
      costCenter === null &&
      dimensionType === 'none' &&
      dimensions === null
    ) {
      const updatedRows = [...formik.values.rows];
      updatedRows.splice(actionIndex, 1);
      return formik.setFieldValue('rows', updatedRows);
    }

    setActionIndex(index);
    setOpenDelete(true);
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
    dispatch(getAllCostCenter());
    dispatch(
      getChartOfAccounts({
        start_point: 0,
        limit: 100,
        search: '',
      })
    ).then(() => {
      if (editJournalData !== null) {
        const partyTypes = [];
        const dimensionTypes = [];
        const rows = [];

        if (editJournalData.items && editJournalData.items.length > 0) {
          for (let i = 0; i < editJournalData.items.length; i++) {
            const val = editJournalData.items[i];

            let dimentionsValue =
              val?.dimension_type && val?.dimension_type === 'Department'
                ? val?.department_information
                : val?.dimension_type === 'Project'
                  ? val?.project_information
                  : val?.dimension_type === 'Location'
                    ? val.location_information
                    : val.employee_information || '';

            const row = {
              account: val.account_information,
              debit: val.debit === 0 ? '' : `${val.debit}`,
              credit: val.credit === 0 ? '' : `${val.credit}`,
              description: val.description || '',
              partyType: val.party_type || 'none',
              party: val.customer_information || null,
              costCenter: val.cost_center_information || null,
              dimensionType: val.dimension_type || 'none',
              dimensions: dimentionsValue || null,
            };

            partyTypes.push(val.party_type);
            dimensionTypes.push(val.dimension_type);
            rows.push(row);
          }
        }
        formik.setFieldValue('rows', rows);

        const getParties = new Set(partyTypes);
        const getDimensions = new Set(dimensionTypes);

        for (const itm of getParties) {
          if (itm !== null) {
            if (itm || itm !== 'none') {
              dispatch(getPartyBySearch({ party: itm }));
            }
          }
        }
        for (const itm of getDimensions) {
          if (itm !== null) {
            if (itm || itm !== 'none') {
              dispatch(
                getDimensionBySearch({
                  dimensionType: itm,
                  search: formikMain.values.business_unit_id.id,
                })
              );
            }
          }
        }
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
  const isShowButtonBar = () => {
    if (isAdd) {
      return true;
    } else {
      if (editJournalData && editJournalData?.entry_status !== 'Approved') {
        return true;
      }
      return false;
    }
  };

  const accountCategoriesToCheck = ['Accounts Receivable', 'Accounts Payable', 'Employees Advances'];

  // console.log('formik', formik.errors, formikMain.errors, formik.values);

  return (
    <>
      <form onSubmit={formik.handleSubmit} style={{ marginTop: '1rem' }}>
        <Paper sx={accountTableStyle}>
          {clmn && (
            <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('account') && (
                      <TableCell style={{ width: '31.25rem', padding: '0' }}>Account</TableCell>
                    )}
                    {isShowColumn('credit') && <TableCell style={{ width: '12.5rem', padding: '0' }}>Debit</TableCell>}
                    {isShowColumn('debit') && <TableCell style={{ width: '12.5rem', padding: '0' }}>Credit</TableCell>}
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
                    <TableCell align="center" width={20}>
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
                        {formik.values &&
                          formik.values.rows &&
                          formik.values.rows.length > 0 &&
                          formik.values.rows.map((row, index) => (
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
                                    style={{
                                      border: '0.0625rem solid rgb(231, 231, 231)',
                                      padding: '0',
                                    }}
                                    width={80}
                                    sx={{ fontWeight: 'bold' }}
                                    align="center"
                                  >
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        height: '3rem',
                                        width: '100%',
                                        justifyContent: 'space-around ',
                                        alignItems: 'center',
                                      }}
                                    >
                                      <IconButton
                                        sx={{
                                          height: '100%',
                                          p: '0',
                                          '&:hover': {
                                            background: 'none',
                                            color: '#000 !important',
                                          },
                                        }}
                                      >
                                        <DragIndicatorIcon fontSize="small" />
                                      </IconButton>
                                      <Box sx={{ mr: '.25rem' }}>{index + 1}</Box>
                                    </Box>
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
                                        disabled={
                                          !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                        }
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        getOptionLabel={(option) => `${option?.account_code} - ${option?.english_name}`}
                                        value={row.account}
                                        onChange={(_, newValue) => {
                                          formik.setFieldValue(`rows[${index}].account`, newValue);
                                          setIsDraft(true);
                                          if (
                                            newValue?.account_category_information?.account_category ===
                                              'Accounts Receivable' ||
                                            newValue?.account_category_information?.account_category ===
                                              'Accounts Payable' ||
                                            newValue?.account_category_information?.account_category ===
                                              'Employees Advances'
                                          ) {
                                            formik.setFieldValue(
                                              `rows[${index}].partyType`,
                                              newValue?.account_category_information?.account_category ===
                                                'Accounts Receivable'
                                                ? 'Customer'
                                                : newValue?.account_category_information?.account_category ===
                                                    'Accounts Payable'
                                                  ? 'Vendors'
                                                  : 'Employee'
                                            );
                                          }
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            focused
                                            disabled={
                                              !isClone &&
                                              editJournalData &&
                                              editJournalData?.entry_status === 'Approved'
                                            }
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
                                        disabled={
                                          !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                        }
                                        focused
                                        sx={{
                                          direction: 'rtl',
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        value={row.debit.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].debit`, e.target.value);
                                          setIsDraft(true);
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
                                        disabled={
                                          !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                        }
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        sx={{
                                          direction: 'rtl',
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        focused
                                        value={row.credit.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].credit`, e.target.value);
                                          setIsDraft(true);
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
                                        disabled={
                                          !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                        }
                                        focused
                                        size="small"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        value={row.description}
                                        onChange={(e) => {
                                          formik.setFieldValue(`rows[${index}].description`, e.target.value);
                                          setIsDraft(true);
                                        }}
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
                                          disabled={
                                            accountCategoriesToCheck.includes(
                                              formik.values.rows?.[index]?.account?.account_category_information
                                                ?.account_category
                                            ) ||
                                            (!isClone &&
                                              editJournalData &&
                                              editJournalData?.entry_status === 'Approved')
                                          }
                                          error={
                                            formik.touched.rows?.[index]?.partyType &&
                                            Boolean(formik.errors.rows?.[index]?.partyType)
                                          }
                                          name={`rows[${index}].partyType`}
                                          value={row.partyType}
                                          onChange={(e) => {
                                            formik.setFieldValue(`rows[${index}].partyType`, e.target.value);
                                            setIsDraft(true);
                                            if (e.target.value === 'none') {
                                              return formik.setFieldValue(`rows[${index}].party`, null);
                                            }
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
                                          <MenuItem value="none"> Chose </MenuItem>
                                          <MenuItem value="Customer">Customer</MenuItem>
                                          <MenuItem value="Vendors">Vendors</MenuItem>
                                          <MenuItem value="Employee">Employee</MenuItem>
                                        </Select>
                                      </TableCell>
                                      <TableCell
                                        style={{
                                          width: '37.5rem',
                                          padding: '.25rem .25rem 0 .25rem',
                                          outline:
                                            formik.touched.rows?.[index]?.party &&
                                            Boolean(formik.errors.rows?.[index]?.party)
                                              ? `0.0625rem solid #d32f2f`
                                              : `0.0625rem solid rgb(231, 231, 231)`,
                                        }}
                                      >
                                        <Autocomplete
                                          sx={{
                                            fieldset: {
                                              border: 'none',
                                            },
                                          }}
                                          focused
                                          options={
                                            (formik?.values?.rows[index]?.partyType &&
                                              parties[formik?.values?.rows[index]?.partyType.toLowerCase()]) ||
                                            []
                                          }
                                          getOptionLabel={(option) => option.customer_code + ' - ' + option.name}
                                          disabled={
                                            (!isClone &&
                                              editJournalData &&
                                              editJournalData?.entry_status === 'Approved') ||
                                            formik.values.rows[index].partyType === 'none'
                                          }
                                          value={row.party}
                                          onChange={(_, newValue) => {
                                            formik.setFieldValue(`rows[${index}].party`, newValue);
                                            setIsDraft(true);
                                          }}
                                          renderInput={(params) => (
                                            <TextField
                                              disabled={
                                                !isClone &&
                                                editJournalData &&
                                                editJournalData?.entry_status === 'Approved'
                                              }
                                              {...params}
                                              variant="outlined"
                                              size="small"
                                              error={
                                                formik.touched.rows?.[index]?.party &&
                                                Boolean(formik.errors.rows?.[index]?.party)
                                              }
                                            />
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
                                        disabled={
                                          !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                        }
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        options={costCenterList}
                                        getOptionLabel={(option) => `${option?.cost_center_name}`}
                                        value={row.costCenter}
                                        onChange={(_, newValue) => {
                                          formik.setFieldValue(`rows[${index}].costCenter`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            disabled={
                                              !isClone &&
                                              editJournalData &&
                                              editJournalData?.entry_status === 'Approved'
                                            }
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
                                          disabled={
                                            !isClone && editJournalData && editJournalData?.entry_status === 'Approved'
                                          }
                                          error={
                                            formik.touched.rows?.[index]?.dimensionType &&
                                            Boolean(formik.errors.rows?.[index]?.dimensionType)
                                          }
                                          name={`rows[${index}].dimensionType`}
                                          value={row.dimensionType}
                                          onChange={(e) => {
                                            formik.setFieldValue(`rows[${index}].dimensionType`, e.target.value);
                                            setIsDraft(true);
                                            if (e.target.value === 'none') {
                                              return formik.setFieldValue(`rows[${index}].dimensions`, null);
                                            }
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
                                          <MenuItem value="none">Choose</MenuItem>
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
                                          outline:
                                            formik.touched.rows?.[index]?.dimensions &&
                                            Boolean(formik.errors.rows?.[index]?.dimensions)
                                              ? `0.0625rem solid #d32f2f`
                                              : `0.0625rem solid rgb(231, 231, 231)`,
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
                                          defaultValue={row.dimensions}
                                          getOptionLabel={(option) => `${option.code || ''} - ${option.name || ''}`}
                                          value={row.dimensions}
                                          disabled={
                                            (!isClone &&
                                              editJournalData &&
                                              editJournalData?.entry_status === 'Approved') ||
                                            formik.values.rows[index].dimensionType === 'none'
                                          }
                                          onChange={(_, newValue) => {
                                            formik.setFieldValue(`rows[${index}].dimensions`, newValue);
                                            setIsDraft(true);
                                          }}
                                          renderInput={(params) => (
                                            <TextField
                                              disabled={
                                                !isClone &&
                                                editJournalData &&
                                                editJournalData?.entry_status === 'Approved'
                                              }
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
                                  <TableCell
                                    align="center"
                                    style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                    width={20}
                                  >
                                    <IconButton
                                      disabled={
                                        (formik.values.rows && formik.values.rows?.length === 2) ||
                                        (!isClone && editJournalData && editJournalData?.entry_status === 'Approved')
                                      }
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
              </Table>
            </TableContainer>
          )}
        </Paper>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button
            disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
            type="button"
            variant="outlined"
            color="primary"
            onClick={() => handleAddRow()}
            size="small"
            startIcon={<AddIcon sx={{ fontSize: '1.25rem' }} />}
          >
            Add Row
          </Button>
          <Box display={'flex'} flexDirection={'column'} mt={1}>
            <Box display={'flex'}>
              <Typography variant="body1" fontWeight={'bold'}>
                Total Debit :
                <Chip
                  sx={{
                    color: 'rgb(17, 141, 87)',
                    bgColor: 'rgba(34, 197, 94, 0.16)',
                    borderRadius: '0.3rem',
                  }}
                  label={formatNumber(formik.values.totalDebit)}
                />
              </Typography>
              <Typography variant="body1" fontWeight={'bold'} ml={3}>
                Total Credit :
                <Chip
                  sx={{
                    color: 'rgb(17, 141, 87)',
                    bgColor: 'rgba(34, 197, 94, 0.16)',
                    borderRadius: '0.3rem',
                  }}
                  label={formatNumber(formik.values.totalCredit)}
                />
              </Typography>
            </Box>
            <Box>
              <Typography variant="body1" fontWeight={'bold'} mt={1}>
                Difference :
                <Chip
                  sx={{
                    color: 'rgb(203 0 0 / 87%)',
                    bgColor: 'rgba(34, 197, 94, 0.16)',
                    borderRadius: '0.3rem',
                  }}
                  label={formatNumber(Math.abs(formik.values.totalCredit - formik.values.totalDebit))}
                />
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            marginTop: '1rem',
          }}
        >
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>{t('Comments & Logs')}</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {isAdd || editJournalData?.entry_status !== 'Approved' ? (
                <Box>
                  <TextField
                    name={'comment'}
                    focused
                    label={t('comment')}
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
                    onChange={(e) => {
                      formik.handleChange(e);
                      setIsDraft(true);
                    }}
                  />
                </Box>
              ) : null}
              {!isAdd && (
                <Box sx={{ mt: isAdd || editJournalData?.entry_status !== 'Approved' ? 1 : -1 }}>
                  <LogsComponent data={editJournalData} />
                </Box>
              )}
            </AccordionDetails>
          </AccordionStyle>
        </Box>
        {isShowButtonBar() && (
          <Box width="100%" display="flex">
            <Button
              onClick={() => {
                navigate('/accounts/journal-entry/');
              }}
              variant="outlined"
              color="primary"
              sx={{ mt: '2rem', ml: 'auto', textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              onClick={() => {
                setIsClosePage(true);
                formikMain.submitForm();
              }}
              variant="contained"
              color="primary"
              sx={{ mt: '2rem', ml: '1rem', textTransform: 'none' }}
            >
              {isAdd ? 'Save and Close' : isDraft ? 'Save Entry' : 'Approve Entry'}
            </Button>
            {isAdd && (
              <Button
                type="submit"
                onClick={() => {
                  formikMain.submitForm();
                }}
                variant="contained"
                color="primary"
                sx={{ mt: '2rem', ml: '1rem', textTransform: 'none' }}
              >
                {'Save as Draft'}
              </Button>
            )}
          </Box>
        )}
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

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default EntryTable;
