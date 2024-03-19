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
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers';

const TasksTable = ({ formik, setIsDraft }) => {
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
        return !row.maintenanceTask || !row.maintenanceStatus || !row.periodicity || !row.assignTo || !row.nextDueDate;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          nextDueDate: new Date().now(),
          assignTo: null,
          maintenanceStatus: null,
          periodicity: null,
          maintenanceTask: '',
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { nextDueDate, assignTo, maintenanceStatus, periodicity, maintenanceTask } = formik.values.rows[index];

    if (!nextDueDate && !assignTo && !maintenanceStatus && !periodicity && !maintenanceTask) {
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
    const obj = JSON.parse(localStorage.getItem('assetMaintenanceTableColumns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('assetMaintenanceTableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('assetMaintenanceTableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('assetMaintenanceTableColumns')) {
    localStorage.setItem(
      'assetMaintenanceTableColumns',
      JSON.stringify({
        nextDueDate: true,
        assignTo: true,
        maintenanceStatus: true,
        periodicity: true,
        maintenanceTask: true,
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
                    {isShowColumn('maintenanceTask') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Maintenance Task</TableCell>
                    )}
                    {isShowColumn('maintenanceStatus') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>maintenanceStatus </TableCell>
                    )}
                    {isShowColumn('periodicity') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Periodicity</TableCell>
                    )}
                    {isShowColumn('assignTo') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Assign To </TableCell>
                    )}
                    {isShowColumn('nextDueDate') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}>Next Due Date</TableCell>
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
                                  {isShowColumn('maintenanceTask') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.maintenanceTask &&
                                          Boolean(formik.errors.rows?.[index]?.maintenanceTask)
                                            ? `0.0625rem solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].maintenanceTask`}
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
                                        value={row.maintenanceTask}
                                        onChange={(e) => {
                                          formik.setFieldValue(`rows[${index}].maintenanceTask`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('maintenanceStatus') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.maintenanceStatus &&
                                          Boolean(formik.errors.rows?.[index]?.maintenanceStatus)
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
                                        value={formik.values.rows?.[index]?.maintenanceStatus}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].maintenanceStatus`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.maintenanceStatus &&
                                              Boolean(formik.errors.rows?.[index]?.maintenanceStatus)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('periodicity') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.periodicity &&
                                          Boolean(formik.errors.rows?.[index]?.periodicity)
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
                                        value={formik.values.rows?.[index]?.periodicity}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].periodicity`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.periodicity &&
                                              Boolean(formik.errors.rows?.[index]?.periodicity)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('assignTo') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.assignTo &&
                                          Boolean(formik.errors.rows?.[index]?.assignTo)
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
                                        value={formik.values.rows?.[index]?.assignTo}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].assignTo`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.assignTo &&
                                              Boolean(formik.errors.rows?.[index]?.assignTo)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('nextDueDate') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.nextDueDate &&
                                          Boolean(formik.errors.rows?.[index]?.nextDueDate)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DatePicker
                                          views={['day']}
                                          inputFormat="DD-MM-YYYY"
                                          // readOnly={true}
                                          value={formik.values.rows?.[index]?.nextDueDate}
                                          onChange={(newValue) => {
                                            formik.setFieldValue(`rows[${index}].nextDueDate`, newValue);
                                            setIsDraft(true);
                                          }}
                                          renderInput={(params) => (
                                            <TextField
                                              sx={{
                                                fieldset: {
                                                  border: 'none',
                                                },
                                              }}
                                              fullWidth
                                              size="small"
                                              focused
                                              {...params}
                                            />
                                          )}
                                        />
                                      </LocalizationProvider>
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
          <Typography>Maintenance Task</Typography>
          <Checkbox
            checked={isShowColumn('maintenanceTask')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('maintenanceTask');
            }}
          />
        </Box>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Maintenance Status</Typography>{' '}
          <Checkbox
            checked={isShowColumn('maintenanceStatus')}
            onChange={() => {
              hideShowTableColumns('maintenanceStatus');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Periodicity</Typography>{' '}
          <Checkbox
            checked={isShowColumn('periodicity')}
            onChange={() => {
              hideShowTableColumns('periodicity');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Assign To</Typography>{' '}
          <Checkbox
            checked={isShowColumn('assignTo')}
            onChange={() => {
              hideShowTableColumns('assignTo');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Next Due Date</Typography>{' '}
          <Checkbox
            checked={isShowColumn('nextDueDate')}
            onChange={() => {
              hideShowTableColumns('nextDueDate');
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

export default TasksTable;
