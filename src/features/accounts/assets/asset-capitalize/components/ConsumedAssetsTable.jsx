import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { t } from 'i18next';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { useFormik } from 'formik';
import * as Yup from 'yup';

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
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';

const ConsumedAssetsTable = ({ formik, setIsDraft }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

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
        return !row.itemCode || !row.assetName || !row.currentAssetValue || !row.assetValue || !row.asset;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          asset: null,
          itemCode: '',
          assetName: '',
          currentAssetValue: '',
          assetValue: '',
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { itemCode, assetName, currentAssetValue, assetValue, asset } = formik.values.rows[index];

    if (!itemCode && !assetName && !currentAssetValue && !assetValue && !asset) {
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
    const obj = JSON.parse(localStorage.getItem('assetCapitalizationConsumedAssetTableColumns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('assetCapitalizationConsumedAssetTableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('assetCapitalizationConsumedAssetTableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('assetCapitalizationConsumedAssetTableColumns')) {
    localStorage.setItem(
      'assetCapitalizationConsumedAssetTableColumns',
      JSON.stringify({
        asset: true,
        itemCode: true,
        assetName: true,
        currentAssetValue: true,
        assetValue: true,
      })
    );
  }

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        {clmn !== -1 && (
          <Paper sx={accountTableStyle}>
            <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('asset') && <TableCell style={{ width: '20rem', padding: '0' }}>Asset</TableCell>}
                    {isShowColumn('assetName') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Asset Name</TableCell>
                    )}
                    {isShowColumn('itemCode') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Item Code</TableCell>
                    )}
                    {isShowColumn('currentAssetValue') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Current Asset Value</TableCell>
                    )}
                    {isShowColumn('assetValue') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Asset Value</TableCell>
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
                                  {isShowColumn('asset') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.asset &&
                                          Boolean(formik.errors.rows?.[index]?.asset)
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
                                        value={formik.values.rows?.[index]?.asset}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].asset`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.asset &&
                                              Boolean(formik.errors.rows?.[index]?.asset)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('assetName') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.assetName &&
                                          Boolean(formik.errors.rows?.[index]?.assetName)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="assetName"
                                        size="small"
                                        value={formik.values.assetName}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                        onChange={(e) => {
                                          formik.setFieldValue(`rows[${index}].assetName`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.assetName &&
                                          Boolean(formik.errors.rows?.[index]?.assetName)
                                        }
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('itemCode') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.itemCode &&
                                          Boolean(formik.errors.rows?.[index]?.itemCode)
                                            ? `0.0625rem solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="itemCode"
                                        size="small"
                                        value={formik.values.itemCode}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                        onChange={(e) => {
                                          formik.setFieldValue(`rows[${index}].itemCode`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.itemCode &&
                                          Boolean(formik.errors.rows?.[index]?.itemCode)
                                        }
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('currentAssetValue') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.currentAssetValue &&
                                          Boolean(formik.errors.rows?.[index]?.currentAssetValue)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="currentAssetValue"
                                        size="small"
                                        value={formik.values.currentAssetValue}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].currentAssetValue`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.currentAssetValue &&
                                          Boolean(formik.errors.rows?.[index]?.currentAssetValue)
                                        }
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('assetValue') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.assetValue &&
                                          Boolean(formik.errors.rows?.[index]?.assetValue)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="assetValue"
                                        size="small"
                                        value={formik.values.assetValue}
                                        InputLabelProps={{ shrink: true }}
                                        fullWidth
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].assetValue`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.assetValue &&
                                          Boolean(formik.errors.rows?.[index]?.assetValue)
                                        }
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
        <Box pt={2} width={'30%'}>
          <TextField
            name="total"
            size="small"
            label="Consumed Asset Total Value"
            value={0.0}
            fullWidth
            InputLabelProps={{ shrink: true }}
            // onChange={(e) => {
            //   // formik.setFieldValue(`rows[${index}].assetValue`, e.target.value);
            //   // setIsDraft(true);
            // }}
            // error={formik.touched.rows?.[index]?.assetValue && Boolean(formik.errors.rows?.[index]?.assetValue)}
          />
        </Box>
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
          <Typography>Item Code</Typography>
          <Checkbox
            checked={isShowColumn('itemCode')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('itemCode');
            }}
          />
        </Box>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Warehouse</Typography>{' '}
          <Checkbox
            checked={isShowColumn('assetName')}
            onChange={() => {
              hideShowTableColumns('assetName');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Qty</Typography>{' '}
          <Checkbox
            checked={isShowColumn('currentAssetValue')}
            onChange={() => {
              hideShowTableColumns('currentAssetValue');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Stock Unit Type</Typography>{' '}
          <Checkbox
            checked={isShowColumn('assetValue')}
            onChange={() => {
              hideShowTableColumns('assetValue');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Valuation Rate</Typography>{' '}
          <Checkbox
            checked={isShowColumn('asset')}
            onChange={() => {
              hideShowTableColumns('asset');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Amount</Typography>{' '}
          <Checkbox
            checked={isShowColumn('amount')}
            onChange={() => {
              hideShowTableColumns('amount');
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

export default ConsumedAssetsTable;
