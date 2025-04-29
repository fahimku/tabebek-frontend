import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { t } from 'i18next';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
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
  FormControlLabel,
  Grid,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';

// functions and helpers importing
import { accountTableStyle } from 'src/features/accounts/styles';

// custom component importing

import i18n from 'src/i18n/i18n';
import MuiModal from 'src/components/ui/MuiModal';
import MuiDialog from 'src/components/form/MuiDialog';

const DragableTable = ({ formik, isAdd, isDraft, setIsDraft, editJournalData, codeGenerate }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { inventoryUnitTypes } = useSelector((s) => s.InventoryProductsSlice);

  const [open, setOpen] = useState(false);
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openClmn, setOpenClmn] = useState(false);
  const [clmn, setClmn] = useState(0);
  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik.values.rows];

      if (updatedRows.length === 1) {
        formik.setFieldValue('rows', []);
        setIsDraft(true);
      } else {
        updatedRows.splice(actionIndex, 1);
        formik.setFieldValue('rows', updatedRows);
        setIsDraft(true);
      }

      // Reset state variables
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  // custom functions
  const handleAddRow = () => {
    const rows = formik.values.rows;

    // Check if any existing row has at least one empty column
    const hasEmptyColumn =
      rows &&
      rows.length > 0 &&
      rows.some((row) => {
        return !row.item || !row.quantity || !row.discountAmount || !row.rate || !row.amount || !row.itemTaxTemplate;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          item: null,
          quantity: '',
          discountAmount: '',
          rate: '',
          amount: '',
          itemTaxTemplate: null,
        },
        ,
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { item, quantity, discountAmount, rate, amount, itemTaxTemplate } = formik.values.rows[index];

    if (!item && !discountAmount && !amount && !quantity && !rate && !amount && !itemTaxTemplate) {
      const updatedRows = [...formik.values.rows];

      if (updatedRows.length === 1) {
        formik.setFieldValue('rows', []);
        setIsDraft(true);
      } else {
        updatedRows.splice(actionIndex, 1);
        formik.setFieldValue('rows', updatedRows);
        setIsDraft(true);
      }
    } else {
      setActionIndex(index);
      setOpenDelete(true);
    }
  };

  const handleDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const rows = Array.from(formik.values.rows);
    const [movedRow] = rows.splice(result.source.index, 1);
    rows.splice(result.destination.index, 0, movedRow);
    formik.setFieldValue('rows', rows);
    setIsDraft(true);
  };

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('salesInvoiceItemTblClmns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('salesInvoiceItemTblClmns'));
    obj[val] = !obj[val];
    localStorage.setItem('salesInvoiceItemTblClmns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('salesInvoiceItemTblClmns')) {
    localStorage.setItem(
      'salesInvoiceItemTblClmns',
      JSON.stringify({
        item: true,
        quantity: true,
        discountAmount: true,
        rate: true,
        amount: true,
        itemTaxTemplate: true,
      })
    );
  }

  return (
    <>
      <form style={{ marginTop: '1rem' }}>
        {clmn !== -1 && (
          <Paper sx={accountTableStyle}>
            <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('item') && <TableCell style={{ width: '20rem', padding: '0' }}> Item Code</TableCell>}

                    {isShowColumn('quantity') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Quantity</TableCell>
                    )}
                    {isShowColumn('discountAmount') && (
                      <TableCell style={{ width: '12.75rem', padding: '0' }}>Discount Amount</TableCell>
                    )}
                    {isShowColumn('rate') && <TableCell style={{ width: '8.75rem', padding: '0' }}>Rate</TableCell>}

                    {isShowColumn('amount') && <TableCell style={{ width: '10.5rem', padding: '0' }}>Amount</TableCell>}
                    {isShowColumn('itemTaxTemplate') && (
                      <TableCell style={{ width: '12.5rem', padding: '0' }}>Item Tax Template</TableCell>
                    )}

                    <TableCell align="center" width={20}>
                      <IconButton
                        onClick={() => {
                          setOpenClmn(!openClmn);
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
                                  {isShowColumn('item') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.item &&
                                          Boolean(formik.errors.rows?.[index]?.item)
                                            ? `0.0625rem solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <Autocomplete
                                        options={[]}
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        getOptionLabel={(option) =>
                                          `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`
                                        }
                                        value={formik.values.rows?.[index]?.item}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].item`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.item &&
                                              Boolean(formik.errors.rows?.[index]?.item)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('quantity') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.quantity &&
                                          Boolean(formik.errors.rows?.[index]?.quantity)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].quantity`}
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        value={row.quantity}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].quantity`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('discountAmount') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.discountAmount &&
                                          Boolean(formik.errors.rows?.[index]?.discountAmount)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].discountAmount`}
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        value={row.discountAmount}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].discountAmount`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('rate') && (
                                    <TableCell
                                      style={{
                                        width: '8rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.rate &&
                                          Boolean(formik.errors.rows?.[index]?.rate)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].rate`}
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        value={row.rate}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].rate`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('amount') && (
                                    <TableCell
                                      style={{
                                        width: '8rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.amount &&
                                          Boolean(formik.errors.rows?.[index]?.amount)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].amount`}
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        type="text"
                                        
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        value={row.amount}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].amount`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('itemTaxTemplate') && (
                                    <TableCell
                                      style={{
                                        width: '8rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.itemTaxTemplate &&
                                          Boolean(formik.errors.rows?.[index]?.itemTaxTemplate)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <Autocomplete
                                        options={[]}
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        getOptionLabel={(option) =>
                                          `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`
                                        }
                                        value={formik.values.rows?.[index]?.itemTaxTemplate}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].itemTaxTemplate`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.itemTaxTemplate &&
                                              Boolean(formik.errors.rows?.[index]?.itemTaxTemplate)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}

                                  <TableCell
                                    align="center"
                                    style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                    width={20}
                                  >
                                    <IconButton onClick={() => handleRemoveRow(index)}>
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
          </Paper>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button
            type="button"
            variant="outlined"
            color="primary"
            onClick={handleAddRow}
            size="small"
            startIcon={<AddIcon sx={{ fontSize: '1.25rem' }} />}
          >
            Add Row
          </Button>
        </Box>
        <Grid pt={3} container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              name={`total_quantity`}
              variant="outlined"
              label={'Total Quantity'}
              fullWidth
              size="small"
              type="text"
              disabled
              sx={{}}
              InputLabelProps={{
                shrink: true,
              }}
              value={formik.values.total_quantity}
              onChange={(e) => {
                e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                formik.setFieldValue(`total_quantity`, e.target.value);
                setIsDraft(true);
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}></Grid>
          <Grid item xs={12} md={4}>
            <TextField
              name={`total`}
              variant="outlined"
              label={'Total (SR)'}
              fullWidth
              size="small"
              disabled
              type="text"
              sx={{}}
              InputLabelProps={{
                shrink: true,
              }}
              value={formik.values.total}
              onChange={(e) => {
                e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                formik.setFieldValue(`total`, e.target.value);
                setIsDraft(true);
              }}
            />
          </Grid>
        </Grid>
      </form>

      <MuiDialog
        open={openClmn}
        title="Manage Table Columns"
        close={() => {
          setOpenClmn(!openClmn);
        }}
        size="xs"
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Item</Typography>
          <Checkbox
            checked={isShowColumn('item')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('item');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Item Tax Terms</Typography>
          <Checkbox
            checked={isShowColumn('itemTaxTerms')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('itemTaxTerms');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Quantity</Typography>
          <Checkbox
            checked={isShowColumn('quantity')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('quantity');
            }}
          />
        </Box>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Discount Amount</Typography>
          <Checkbox
            checked={isShowColumn('discountAmount')}
            onChange={() => {
              hideShowTableColumns('discountAmount');
            }}
          />
        </Box>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Rate</Typography>
          <Checkbox
            checked={isShowColumn('rate')}
            onChange={() => {
              hideShowTableColumns('rate');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Amount</Typography>
          <Checkbox
            checked={isShowColumn('amount')}
            onChange={() => {
              hideShowTableColumns('amount');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Item Tax Template</Typography>
          <Checkbox
            checked={isShowColumn('itemTaxTemplate')}
            onChange={() => {
              hideShowTableColumns('itemTaxTemplate');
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

export default DragableTable;
