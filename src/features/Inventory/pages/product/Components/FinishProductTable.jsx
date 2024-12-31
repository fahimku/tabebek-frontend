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
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Autocomplete,
  Button,
  IconButton,
  Paper,
  Typography,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// functions and helpers importing
import { accountTableStyle } from 'src/features/accounts/styles';
import { getRecipeProductList } from '../configs/ProductCategoryApi';
// custom component importingt
import MuiModal from 'src/components/ui/MuiModal';
import i18n from 'src/i18n/i18n';
import { debounce } from 'lodash';

const FinishProductTable = ({ formik, setIsDraft }) => {
  const dispatch = useDispatch();
  const { singleProduct, inventoryUnitTypes, recipeProductList } = useSelector((s) => s.InventoryProductsSlice);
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
        return !row.product_id || !row.unit_id || !row.qty;
      });

    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          id: '',
          product_id: null,
          unit_id: null,
          qty: '',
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
      <form>
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>No</TableCell>
                  <TableCell style={{ width: '25rem', padding: '0' }}> Product</TableCell>
                  <TableCell style={{ width: '18.75rem', padding: '0' }}> Unit </TableCell>
                  <TableCell style={{ width: '6.25rem', padding: '0' }}>QTY</TableCell>
                  <TableCell style={{ width: '5rem', padding: '0' }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="finishProductRows">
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

                                {/* {console.log('formik', formik.errors.rows[index]?.product_id)} */}
                                <TableCell
                                  style={{
                                    width: '600px',
                                    padding: '.25rem .25rem 0 .25rem',
                                    outline:
                                      formik.touched.rows?.[index]?.product_id &&
                                      Boolean(formik.errors.rows?.[index]?.product_id)
                                        ? `1px solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <Autocomplete
                                    options={recipeProductList || []}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    getOptionLabel={(option) =>
                                      `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`
                                    }
                                    onKeyUp={async (e) => {
                                      const isAlphanumeric = /^[a-zA-Z0-9]+$/.test(e.key);
                                      if (e.key.length > 1) return false;
                                      if (isAlphanumeric && !formik.values.rows?.[index]?.product_id) {
                                        dispatch(getRecipeProductList(e.target.value));
                                      }
                                    }}
                                    value={formik.values.rows?.[index]?.product_id}
                                    onChange={(_, newValue) => {
                                      formik.setFieldValue(`rows[${index}].product_id`, newValue);
                                      setIsDraft(true);
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        variant="outlined"
                                        size="small"
                                        error={
                                          formik.touched.rows?.[index]?.product_id &&
                                          Boolean(formik.errors.rows?.[index]?.product_id)
                                        }
                                      />
                                    )}
                                  />
                                </TableCell>
                                <TableCell
                                  style={{
                                    width: '6.25rem',
                                    padding: '.25em',
                                    outline:
                                      formik.touched.rows?.[index]?.unit_id &&
                                      Boolean(formik.errors.rows?.[index]?.unit_id)
                                        ? `0.0625rem solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                >
                                  <Autocomplete
                                    options={inventoryUnitTypes || []}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    getOptionLabel={(option) =>
                                      `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`
                                    }
                                    value={formik.values.rows?.[index]?.unit_id}
                                    onChange={(event, newValue) => {
                                      formik.setFieldValue(`rows[${index}].unit_id`, newValue);
                                      setIsDraft(true);
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        variant="outlined"
                                        size="small"
                                        error={
                                          formik.touched.rows?.[index]?.unit_id &&
                                          Boolean(formik.errors.rows?.[index]?.unit_id)
                                        }
                                      />
                                    )}
                                  />
                                </TableCell>

                                <TableCell
                                  width={'18.75rem'}
                                  style={{
                                    width: '12.5rem',
                                    padding: '.25em',
                                    outline:
                                      formik.touched.rows?.[index]?.qty && Boolean(formik.errors.rows?.[index]?.qty)
                                        ? `0.0625rem solid #d32f2f`
                                        : `0.0625rem solid rgb(231, 231, 231)`,
                                  }}
                                  textAlign={'center'}
                                >
                                  <TextField
                                    name={`rows[${index}].qty`}
                                    sx={{
                                      fieldset: {
                                        border: 'none',
                                      },
                                    }}
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    type="text"
                                    value={row?.qty}
                                    onChange={(e) => {
                                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                      formik.setFieldValue(`rows[${index}].qty`, e.target.value);
                                      setIsDraft(true);
                                    }}
                                    error={
                                      formik.touched.rows?.[index]?.qty && Boolean(formik.errors.rows?.[index]?.qty)
                                    }
                                  />
                                </TableCell>

                                <TableCell
                                  align="center"
                                  style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                  width={20}
                                >
                                  <IconButton onClick={() => handleRemoveRow(index)}>
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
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

export default FinishProductTable;
