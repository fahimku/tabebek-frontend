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

const SalesTeam = ({ formik, isAdd, isDraft, setIsDraft, editJournalData, codeGenerate }) => {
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
          !row.salesPerson || !row.contribution || !row.contributionToNetTotal || !row.commissionRate || !row.incentives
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
          salesPerson: null,
          contribution: '',
          contributionToNetTotal: '',
          commissionRate: '',
          incentives: '',
        },
      ]);
      setIsDraft(true);
    }
  };

  const handleRemoveRow = (index) => {
    const { salesPerson, contribution, contributionToNetTotal, commissionRate, incentives } = formik.values.rows[index];

    if (!salesPerson && !contribution && !contributionToNetTotal && !commissionRate && !incentives) {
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
    const obj = JSON.parse(localStorage.getItem('salesOrderSalesTeamTabl'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('salesOrderSalesTeamTabl'));
    obj[val] = !obj[val];
    localStorage.setItem('salesOrderSalesTeamTabl', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('salesOrderSalesTeamTabl')) {
    localStorage.setItem(
      'salesOrderSalesTeamTabl',
      JSON.stringify({
        salesPerson: true,
        contribution: true,
        contributionToNetTotal: true,
        commissionRate: true,
        incentives: true,
      })
    );
  }

  return (
    <>
      <form>
        {clmn !== -1 && (
          <Paper sx={accountTableStyle}>
            <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>No</TableCell>
                    {isShowColumn('salesPerson') && (
                      <TableCell style={{ width: '20rem', padding: '0' }}> Sales Person</TableCell>
                    )}

                    {isShowColumn('contribution') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Contribution</TableCell>
                    )}
                    {isShowColumn('contributionToNetTotal') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Contribution to Net Total</TableCell>
                    )}
                    {isShowColumn('commissionRate') && (
                      <TableCell style={{ width: '8.75rem', padding: '0' }}>Commission Rate</TableCell>
                    )}
                    {isShowColumn('incentives') && (
                      <TableCell style={{ width: '5rem', padding: '0' }}>Incentives</TableCell>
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
                                  {isShowColumn('salesPerson') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.salesPerson &&
                                          Boolean(formik.errors.rows?.[index]?.salesPerson)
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
                                        value={formik.values.rows?.[index]?.salesPerson}
                                        // getOptionDisabled={(option) => option.id === unitType.id}
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].salesPerson`, newValue);
                                          setIsDraft(true);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.salesPerson &&
                                              Boolean(formik.errors.rows?.[index]?.salesPerson)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('contribution') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.contribution &&
                                          Boolean(formik.errors.rows?.[index]?.contribution)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].contribution`}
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
                                        value={row.contribution}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].contribution`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('contributionToNetTotal') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.contributionToNetTotal &&
                                          Boolean(formik.errors.rows?.[index]?.contributionToNetTotal)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].contributionToNetTotal`}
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
                                        value={row.contributionToNetTotal}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].contributionToNetTotal`, e.target.value);
                                          setIsDraft(true);
                                        }}
                                      />
                                    </TableCell>
                                  )}
                                  {isShowColumn('incentives') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.incentives &&
                                          Boolean(formik.errors.rows?.[index]?.incentives)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <TextField
                                        name={`rows[${index}].incentives`}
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
                                        value={row.incentives}
                                        onChange={(e) => {
                                          e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                                          formik.setFieldValue(`rows[${index}].incentives`, e.target.value);
                                          setIsDraft(true);
                                        }}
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
          <Typography>Sales Person</Typography>
          <Checkbox
            checked={isShowColumn('salesPerson')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('salesPerson');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Contribution</Typography>
          <Checkbox
            checked={isShowColumn('contribution')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('contribution');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Contribution to Net Total</Typography>
          <Checkbox
            checked={isShowColumn('contributionToNetTotal')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('contributionToNetTotal');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Commission Rate</Typography>
          <Checkbox
            checked={isShowColumn('commissionRate')}
            onChange={() => {
              hideShowTableColumns('commissionRate');
            }}
          />
        </Box>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Incentives</Typography>
          <Checkbox
            checked={isShowColumn('incentives')}
            onChange={() => {
              hideShowTableColumns('incentives');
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

export default SalesTeam;
