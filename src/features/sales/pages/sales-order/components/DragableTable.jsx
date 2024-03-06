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
        return (
          !row.code ||
          !row.amount ||
          !row.quantity ||
          !row.rate ||
          !row.itemTaxTerms ||
          !row.marginRate ||
          !row.rateWith ||
          !row.discount
        );
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          code: null,
          item_tax_terms: null,
          quantity: '',
          marginRate: '',
          rateWith: '',
          discount: '',
          rate: '',
          amount: '',
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { discount, rateWith, marginRate, code, itemTaxTerms, amount, quantity, rate } = formik.values.rows[index];

    if (!code && !rateWith && !discount && !quantity && !rate && !amount && !marginRate && !itemTaxTerms) {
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
    const obj = JSON.parse(localStorage.getItem('salesItemTblClmns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('salesItemTblClmns'));
    obj[val] = !obj[val];
    localStorage.setItem('salesItemTblClmns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('salesItemTblClmns')) {
    localStorage.setItem(
      'salesItemTblClmns',
      JSON.stringify({
        code: true,
        itemTaxTerms: true,
        quantity: true,
        marginRate: true,
        rateWith: true,
        discount: true,
        rate: true,
        amount: true,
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
                    {isShowColumn('itemCode') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}> Item Code</TableCell>
                    )}

                    {isShowColumn('quantity') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Quantity</TableCell>
                    )}
                    {isShowColumn('marginRate') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Margin Rate</TableCell>
                    )}
                    {isShowColumn('rateWith') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Rate With</TableCell>
                    )}
                    {isShowColumn('rate') && <TableCell style={{ width: '5rem', padding: '0' }}>Rate</TableCell>}
                    {isShowColumn('amount') && <TableCell style={{ width: '12.5rem', padding: '0' }}>Amount</TableCell>}
                    {isShowColumn('itemTaxTerms') && (
                      <TableCell style={{ width: '12.5rem', padding: '0' }}>Item Tax Terms</TableCell>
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
                                  {isShowColumn('itemCode') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.code &&
                                          Boolean(formik.errors.rows?.[index]?.code)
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
                                        value={formik.values.rows?.[index]?.code}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].code`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.code &&
                                              Boolean(formik.errors.rows?.[index]?.code)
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
                                  {isShowColumn('marginRate') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.marginRate &&
                                          Boolean(formik.errors.rows?.[index]?.marginRate)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].marginRate`}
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
                                        value={row.marginRate}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].marginRate`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('rateWith') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.rateWith &&
                                          Boolean(formik.errors.rows?.[index]?.rateWith)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].rateWith`}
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
                                        value={row.rateWith}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].rateWith`, e.target.value);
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
                                        disabled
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
                                  {isShowColumn('itemTaxTerms') && (
                                    <TableCell
                                      style={{
                                        width: '8rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.itemTaxTerms &&
                                          Boolean(formik.errors.rows?.[index]?.itemTaxTerms)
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
                                        value={formik.values.rows?.[index]?.itemTaxTerms}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].itemTaxTerms`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.itemTaxTerms &&
                                              Boolean(formik.errors.rows?.[index]?.itemTaxTerms)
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
          <Typography>Item Code </Typography>
          <Checkbox
            checked={isShowColumn('code')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('itemCode');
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
          <Typography>Margin Rate</Typography>
          <Checkbox
            checked={isShowColumn('marginRate')}
            onChange={() => {
              hideShowTableColumns('marginRate');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Rate With</Typography>
          <Checkbox
            checked={isShowColumn('rateWith')}
            onChange={() => {
              hideShowTableColumns('rateWith');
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
