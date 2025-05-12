import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { t } from 'i18next';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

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
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';

// functions and helpers importing
import { accountTableStyle } from 'src/features/accounts/styles';

// custom component importing
import MuiDialog from 'src/components/form/MuiDialog';

import i18n from 'src/i18n/i18n';
import { handleProductActivityLogs } from '../configs/ProductCategorySlice';
import MuiModal from 'src/components/ui/MuiModal';

const DragableTable = ({ unitType, formik, isAdd, isDraft, setIsDraft, editJournalData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id: productID } = useParams();

  const { inventoryUnitTypes, singleProduct } = useSelector((s) => s.InventoryProductsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [open, setOpen] = useState(false);
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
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
        return !row.unit_purchase_price || !row.number || !row.unit_selling_price || !row.of_unit || !row.unit_of;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          unit_purchase_price: '',
          number: '',
          unit_selling_price: '',
          of_unit: unitType,
          unit_of: null,
          barcode: '',
          purchase_price_includes_vat: false,
          selling_price_includes_vat: false,
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    setActionIndex(index);
    setOpenDelete(true);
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

  return (
    <>
      <form sx={{ marginTop: '1rem' }}>
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center">{t('#')}</TableCell>
                  <TableCell width="4rem">{t('1 unit of')}</TableCell>
                  <TableCell width=".7rem" align="center">
                    {t('=')}
                  </TableCell>
                  <TableCell width="6.25rem">{t('Number')}</TableCell>
                  <TableCell width="18.75rem">{t('Of Unit')}</TableCell>
                  <TableCell width="12.5rem">{t('unit_purchase_price')}</TableCell>
                  <TableCell width="12.5rem">{t('purchase_price_includes_vat')}</TableCell>
                  <TableCell width="12.5rem">{t('unit_selling_price')}</TableCell>
                  <TableCell width="15.625rem">{t('selling_price_includes_vat')}</TableCell>
                  <TableCell width="12.5rem">{t('barcode')}</TableCell>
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
                          <Draggable key={index} draggableId={index?.toString()} index={index}>
                            {(provided) => (
                              <TableRow
                                key={index}
                                hover
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                sx={{
                                  '.MuiTableCell-root': {
                                    padding: '0 16px !important',
                                  },
                                }}
                              >
                                <TableCell
                                  sx={{
                                    border: '0.0625rem solid rgb(231, 231, 231)',
                                    fontWeight: 'bold',
                                  }}
                                  width={80}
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

                                <TableCell
                                  sx={{
                                    width: '200px',
                                    outline:
                                      formik.touched.rows?.[index]?.unit_of &&
                                      Boolean(formik.errors.rows?.[index]?.unit_of)
                                        ? `1px solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <Autocomplete
                                    options={inventoryUnitTypes || []}
                                    disabled={!Boolean(unitType)}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    getOptionLabel={(option) =>
                                      `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`
                                    }
                                    value={formik.values.rows?.[index]?.unit_of}
                                    getOptionDisabled={(option) => option.id === unitType.id}
                                    onChange={(event, newValue) => {
                                      formik.setFieldValue(`rows[${index}].unit_of`, newValue);
                                      setIsDraft(true);
                                      if (productID) {
                                        dispatch(
                                          handleProductActivityLogs({
                                            check: 'addUpdate',
                                            id: `Unit Type`,
                                            newLog: newValue?.unit_type || 'N/A',
                                            updatedBy: userData?.name,
                                            prevValue:
                                              (singleProduct?.product_variation &&
                                                singleProduct?.product_variation[index] &&
                                                singleProduct?.product_variation[index]?.unit_of_information &&
                                                singleProduct?.product_variation[index]?.unit_of_information
                                                  ?.unit_type) ||
                                              'N/A',
                                          })
                                        );
                                      }
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        variant="outlined"
                                        size="small"
                                        error={
                                          formik.touched.rows?.[index]?.unit_of &&
                                          Boolean(formik.errors.rows?.[index]?.unit_of)
                                        }
                                      />
                                    )}
                                  />
                                </TableCell>

                                <TableCell
                                  sx={{
                                    border: '0.0625rem solid rgb(231, 231, 231)',
                                    fontWeight: 'bold',
                                  }}
                                  width={10}
                                  align="center"
                                >
                                  =
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '6.25rem',
                                    outline:
                                      formik.touched.rows?.[index]?.number &&
                                      Boolean(formik.errors.rows?.[index]?.number)
                                        ? `0.0625rem solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <TextField
                                    name={`rows[${index}].number`}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    type="text"
                                    value={row.number.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                                    onChange={(e) => {
                                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                      formik.setFieldValue(`rows[${index}].number`, e.target.value);
                                      if (productID) {
                                        dispatch(
                                          handleProductActivityLogs({
                                            check: 'addUpdate',
                                            id: `Numbers`,
                                            newLog: e.target.value || 'N/A',
                                            updatedBy: userData?.name,
                                            prevValue:
                                              (singleProduct?.product_variation &&
                                                singleProduct?.product_variation[index] &&
                                                singleProduct?.product_variation[index]?.number) ||
                                              'N/A',
                                          })
                                        );
                                      }
                                      setIsDraft(true);
                                    }}
                                    error={
                                      formik.touched.rows?.[index]?.number &&
                                      Boolean(formik.errors.rows?.[index]?.number)
                                    }
                                  />
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    outline: `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <Box p={1}>
                                    {unitType
                                      ? `${i18n.dir() === 'ltr' ? unitType?.unit_type : unitType?.unit_type_arabic}`
                                      : '-'}
                                  </Box>
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    outline:
                                      formik.touched.rows?.[index]?.unit_purchase_price &&
                                      Boolean(formik.errors.rows?.[index]?.unit_purchase_price)
                                        ? `1px solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <TextField
                                    name={`rows[${index}].unit_purchase_price`}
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
                                    value={row.unit_purchase_price.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                                    onChange={(e) => {
                                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                      formik.setFieldValue(`rows[${index}].unit_purchase_price`, e.target.value);
                                      if (productID) {
                                        dispatch(
                                          handleProductActivityLogs({
                                            check: 'addUpdate',
                                            id: `Unit purchase price`,
                                            newLog: e.target.value || 'N/A',
                                            updatedBy: userData?.name,
                                            prevValue:
                                              (singleProduct?.product_variation &&
                                                singleProduct?.product_variation[index] &&
                                                singleProduct?.product_variation[index]?.unit_purchase_price) ||
                                              'N/A',
                                          })
                                        );
                                      }
                                      setIsDraft(true);
                                    }}
                                  />
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    outline: `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        name={`rows[${index}].purchase_price_includes_vat`}
                                        color="primary"
                                        size="small"
                                        checked={formik.values.rows[index]?.purchase_price_includes_vat || false}
                                        onChange={(e) => {
                                          formik.setFieldValue(
                                            `rows[${index}].purchase_price_includes_vat`,
                                            e.target.checked
                                          );
                                          if (productID) {
                                            dispatch(
                                              handleProductActivityLogs({
                                                check: 'addUpdate',
                                                id: `Purchase price includes vat`,
                                                newLog: e.target.checked ? 'Yes' : 'No',
                                                updatedBy: userData?.name,
                                                prevValue:
                                                  singleProduct?.product_variation &&
                                                  singleProduct?.product_variation[index] &&
                                                  singleProduct?.product_variation[index]?.purchase_price_include_vat
                                                    ? 'Yes'
                                                    : 'No',
                                              })
                                            );
                                          }
                                          setIsDraft(true);
                                        }}
                                      />
                                    }
                                  />
                                </TableCell>
                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    outline:
                                      formik.touched.rows?.[index]?.unit_selling_price &&
                                      Boolean(formik.errors.rows?.[index]?.unit_selling_price)
                                        ? `0.0625rem solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <TextField
                                    name={`rows[${index}].unit_selling_price`}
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
                                    value={row.unit_selling_price.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                                    onChange={(e) => {
                                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                      formik.setFieldValue(`rows[${index}].unit_selling_price`, e.target.value);
                                      if (productID) {
                                        dispatch(
                                          handleProductActivityLogs({
                                            check: 'addUpdate',
                                            id: `Purchase price includes vat`,
                                            newLog: e.target.value || '',
                                            updatedBy: userData?.name,
                                            prevValue:
                                              singleProduct?.product_variation &&
                                              singleProduct?.product_variation[index] &&
                                              singleProduct?.product_variation[index]?.purchase_price_include_vat
                                                ? 'Yes'
                                                : 'No',
                                          })
                                        );
                                      }
                                      setIsDraft(true);
                                    }}
                                    error={
                                      formik.touched.rows?.[index]?.unit_selling_price &&
                                      Boolean(formik.errors.rows?.[index]?.unit_selling_price)
                                    }
                                  />
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    border: '0.0625rem solid rgb(231, 231, 231)',
                                  }}
                                >
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        name={`rows[${index}].selling_price_includes_vat`}
                                        color="primary"
                                        size="small"
                                        checked={formik.values.rows[index]?.selling_price_includes_vat || false}
                                        onChange={(e) => {
                                          formik.setFieldValue(
                                            `rows[${index}].selling_price_includes_vat`,
                                            e.target.checked
                                          );
                                          setIsDraft(true);
                                        }}
                                      />
                                    }
                                  />
                                </TableCell>

                                <TableCell
                                  sx={{
                                    width: '12.5rem',
                                    outline:
                                      formik.touched.rows?.[index]?.barcode &&
                                      Boolean(formik.errors.rows?.[index]?.barcode)
                                        ? `1px solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <TextField
                                    name={`rows[${index}].barcode`}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    type="text"
                                    value={row.barcode}
                                    onChange={(e) => {
                                      formik.setFieldValue(`rows[${index}].barcode`, e.target.value);
                                      setIsDraft(true);
                                    }}
                                  />
                                </TableCell>

                                <TableCell
                                  align="center"
                                  sx={{ border: '0.0625rem solid rgb(231, 231, 231)', padding: '0 16px' }}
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
      </form>

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default DragableTable;
