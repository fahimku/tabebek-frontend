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
  Checkbox,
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
import { getChartAccountsDropdown } from 'src/features/accounts/config/AccountsApi';
import { handleCustomerGroupsActivityLogs } from '../config/VendorsGroupsSlice';

const AccountsTable = ({ formik, updateData }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const dispatch = useDispatch();

  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openClmn, setOpenClmn] = useState(false);
  const [clmn, setClmn] = useState(0);
  const [accounts, setAccounts] = useState([]);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handleLogs = (type) => {
    dispatch(
      handleCustomerGroupsActivityLogs({
        check: 'addUpdate',
        id: `Accounts Table`,
        newLog: type === 'Add' ? 'Add Row' : 'Remove Row',
        prevValue: '',
        updatedBy: userData?.name,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik.values.rows];

      if (updatedRows.length === 1) {
        formik.setFieldValue('rows', []);
        handleLogs();
      } else {
        updatedRows.splice(actionIndex, 1);
        formik.setFieldValue('rows', updatedRows);
        handleLogs();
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
        return !row.branch || !row.account;
      });
    if (hasEmptyColumn) {
      // show a message
      toast.warning('Please fill all rows.');
    } else {
      // Add a new row
      formik.setFieldValue('rows', [
        ...rows,
        {
          branch: null,
          account: null,
        },
      ]);
      handleLogs('Add');
    }
  };

  const handleRemoveRow = (index) => {
    const { branch, account } = formik.values.rows[index];
    const updatedRows = [...formik.values.rows];

    if (!branch && !account) {
      // If there is only one row, clear the rows array
      if (updatedRows.length === 1) {
        formik.setFieldValue('rows', []);
        handleLogs();
      } else {
        // Remove the row at the specified index
        updatedRows.splice(index, 1);
        formik.setFieldValue('rows', updatedRows);
        handleLogs();
      }
    } else {
      // If the row has data, open the delete confirmation modal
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
    handleCustomerGroupsActivityLogs({
      check: 'addUpdate',
      id: `Accounts Table`,
      newLog: 'row position changed',
      prevValue: '',
      updatedBy: userData?.name,
    });
  };

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('vendorsGroupAccountTableColumns'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('vendorsGroupAccountTableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('vendorsGroupAccountTableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  if (!localStorage.getItem('vendorsGroupAccountTableColumns')) {
    localStorage.setItem(
      'vendorsGroupAccountTableColumns',
      JSON.stringify({
        branch: true,
        account: true,
      })
    );
  }

  useEffect(() => {
    dispatch(getChartAccountsDropdown(''))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setAccounts(data?.data);
        }
      });
  }, []);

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
                    {isShowColumn('branch') && <TableCell style={{ width: '20rem', padding: '0' }}>Branch</TableCell>}
                    {isShowColumn('account') && <TableCell style={{ width: '20rem', padding: '0' }}>Account</TableCell>}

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
                                  {isShowColumn('branch') && (
                                    <TableCell
                                      style={{
                                        width: '20rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.branch &&
                                          Boolean(formik.errors.rows?.[index]?.branch)
                                            ? '0.0625rem solid #d32f2f'
                                            : '0.0625rem solid rgb(231, 231, 231)',
                                      }}
                                    >
                                      <Autocomplete
                                        options={logedinBusinessunitList || []}
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        getOptionLabel={(option) =>
                                          `${i18n.dir() === 'ltr' ? option.name : option.name}`
                                        }
                                        // value={formik.values.rows?.[index]?.branch}
                                        value={
                                          logedinBusinessunitList.find(
                                            (option) => option.id === formik.values.rows?.[index]?.branch?.id
                                          ) || null
                                        }
                                        getOptionDisabled={(option) =>
                                          formik.values.rows.some(
                                            (itm, idx) => idx !== index && Number(option.id) === Number(itm?.branch?.id)
                                          )
                                        }
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].branch`, newValue);
                                        }}
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            variant="outlined"
                                            size="small"
                                            error={
                                              formik.touched.rows?.[index]?.branch &&
                                              Boolean(formik.errors.rows?.[index]?.branch)
                                            }
                                          />
                                        )}
                                      />
                                    </TableCell>
                                  )}

                                  {isShowColumn('account') && (
                                    <TableCell
                                      style={{
                                        width: '8.5rem',
                                        padding: '.25em',
                                        outline:
                                          formik.touched.rows?.[index]?.account &&
                                          Boolean(formik.errors.rows?.[index]?.account)
                                            ? `1px solid #d32f2f`
                                            : `0.0625rem solid rgb(231, 231, 231)`,
                                      }}
                                    >
                                      <Autocomplete
                                        options={accounts || []}
                                        sx={{
                                          fieldset: {
                                            border: 'none',
                                          },
                                        }}
                                        getOptionLabel={(option) =>
                                          `${i18n.dir() === 'ltr' ? option.english_name : option.arabic_name}`
                                        }
                                        // value={formik.values.rows?.[index]?.account || ''}
                                        value={
                                          accounts.find(
                                            (option) => option.id === formik.values.rows?.[index]?.account?.id
                                          ) || null
                                        }
                                        // getOptionDisabled={(option) =>
                                        //   formik.values.rows.some(
                                        //     (itm, idx) =>
                                        //       idx !== index && Number(option.id) === Number(itm?.account?.id)
                                        //   )
                                        // }
                                        onChange={(event, newValue) => {
                                          formik.setFieldValue(`rows[${index}].account`, newValue);
                                        }}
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

                                  <TableCell
                                    align="center"
                                    style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                    width={20}
                                  >
                                    <IconButton
                                      disabled={formik.values.rows.length < 2}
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
          <Typography>Branch</Typography>
          <Checkbox
            checked={isShowColumn('branch')}
            disabled={true}
            onChange={() => {
              hideShowTableColumns('branch');
            }}
          />
        </Box>

        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Typography>Account</Typography>{' '}
          <Checkbox
            checked={isShowColumn('account')}
            onChange={() => {
              hideShowTableColumns('account');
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

export default AccountsTable;
