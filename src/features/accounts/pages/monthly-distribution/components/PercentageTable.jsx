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

const PercentageTable = ({ formik, isAdd, isDraft, setIsDraft, editJournalData, codeGenerate }) => {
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
        return !row.percentageAllocation || !row.month;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          month: '',
          percentageAllocation: '',
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { month, percentageAllocation } = formik.values.rows[index];

    if (!month && !percentageAllocation) {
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
    const obj = JSON.parse(localStorage.getItem('monthlyDistributionPercentagesTbl'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('monthlyDistributionPercentagesTbl'));
    obj[val] = !obj[val];
    localStorage.setItem('monthlyDistributionPercentagesTbl', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('monthlyDistributionPercentagesTbl')) {
    localStorage.setItem(
      'monthlyDistributionPercentagesTbl',
      JSON.stringify({
        month: true,
        percentageAllocation: true,
      })
    );
  }

  return (
    <>
      <form style={{ marginTop: '0rem' }}>
        {clmn !== -1 && (
          <Paper sx={accountTableStyle}>
            <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('month') && <TableCell style={{ width: '20rem', padding: '0' }}>Month</TableCell>}
                    {isShowColumn('percentageAllocation') && (
                      <TableCell style={{ width: '6.25rem', padding: '0' }}>Percentage Allocation</TableCell>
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

                                  {isShowColumn('month') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.month &&
                                          Boolean(formik.errors.rows?.[index]?.month)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        variant="outlined"
                                        value={formik.values.rows?.[index]?.month}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        size={'small'}
                                        fullWidth
                                        id="month"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="month"
                                        onChange={(e) => {
                                          formik.setFieldValue(`rows[${index}].month`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.month &&
                                          Boolean(formik.errors.rows?.[index]?.month)
                                        }
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('percentageAllocation') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.percentageAllocation &&
                                          Boolean(formik.errors.rows?.[index]?.percentageAllocation)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        variant="outlined"
                                        value={formik.values.rows?.[index]?.percentageAllocation}
                                        InputLabelProps={{
                                          shrink: true,
                                        }}
                                        size={'small'}
                                        fullWidth
                                        id="percentageAllocation"
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        name="percentageAllocation"
                                        onChange={(e) => {
                                          const input = e.target.value;
                                          // Regular expression to allow only numbers with an optional decimal point
                                          const regex = /^[0-9]*(\.[0-9]*)?$/;

                                          // Check if the input matches the regex pattern
                                          if (regex.test(input) || input === '') {
                                            // Check if the input already contains a decimal point
                                            if (input.split('.').length <= 2) {
                                              formik.setFieldValue(`rows[${index}].percentageAllocation`, input);
                                              setIsDraft(true);
                                            }
                                          }
                                        }}
                                        error={
                                          formik.touched.rows?.[index]?.percentageAllocation &&
                                          Boolean(formik.errors.rows?.[index]?.percentageAllocation)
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
          <Typography>Month</Typography>
          <Checkbox
            checked={isShowColumn('month')}
            onChange={() => {
              hideShowTableColumns('month');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Percentage Allocation</Typography>
          <Checkbox
            checked={isShowColumn('percentageAllocation')}
            onChange={() => {
              hideShowTableColumns('percentageAllocation');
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

export default PercentageTable;
