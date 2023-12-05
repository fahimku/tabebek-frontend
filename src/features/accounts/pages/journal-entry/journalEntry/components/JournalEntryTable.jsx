import React, { useState, useMemo, useRef, useEffect } from 'react';
import DataTable from 'react-data-table-component';
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  MenuItem,
  TextField,
  Tooltip,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { GetAllAccounts, GetAllCostCenterForSearch } from 'src/features/accounts/config/AccountsApi';
import { handleJournal, handleStatus } from '../../config/JournalSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { GetDimantionBySearch, GetPartyBySearch } from '../../config/JournalApi';
import SettingsIcon from '@mui/icons-material/Settings';
const JournalEntryTable = () => {
  const searchRef = useRef();
  const dispatch = useDispatch();
  const { journalItems } = useSelector((state) => state.JournalSlice);
  const { costCenterList } = useSelector((state) => state.AccountsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { accountsList } = useSelector((state) => state.AccountsSlice);

  useEffect(() => {
    if (searchRef.current) return;
    searchRef.current = true;
    if (costCenterList.length === 0) {
      dispatch(GetAllCostCenterForSearch());
    }

    if (accountsList.length === 0) {
      dispatch(
        GetAllAccounts({
          start_point: 0,
          limit: 100,
          search: '',
        })
      );
    }
  }, []);

  const handleAdd = () => {
    dispatch(handleStatus(true));
    dispatch(
      handleJournal({
        item: '',
        check: 'add',
      })
    );
  };
  const handleRemove = (index) => {
    dispatch(handleStatus(true));
    dispatch(
      handleJournal({
        item: {
          key: index,
        },
        check: 'remove',
      })
    );
  };

  const tableColums = [
    {
      name: 'Account',
      sortable: false,
      omit: false,
      width: '15%',
      style: (row) => ({ backgroundColor: row.account_id === '' ? 'pink' : 'white' }),
      cell: (row, index) => {
        return (
          <Autocomplete
            sx={{
              width: '100%',
              '.MuiAutocomplete-root': {
                width: '100%',
                '& .MuiInput-root': {
                  border: 'none !important',
                },
                '& .MuiInputBase-root': {
                  borderRadius: '0 !important',
                  borderColor: 'white !important',
                },
              },
            }}
            // fullWidth
            size="small"
            name="account_id"
            options={accountsList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => `${option?.account_code || ''}  ${option?.english_name || ''}` || ''}
            disableCloseOnSelect
            value={row?.account_id || null}
            onChange={(_, newValue) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    account_id: newValue,
                  },
                  check: 'account_id',
                })
              );
            }}
            renderInput={(params) => <TextField {...params} placeholder="Select Account" />}
          />
        );
      },
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => row?.debit,
      cell: (row, index) => {
        return (
          <TextField
            size="small"
            name="debit"
            type="number"
            value={row?.debit}
            sx={styles}
            placeholder="Debit Amt."
            onChange={(e) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    debit: e.target.value,
                  },
                  check: 'debit',
                })
              );
            }}
          />
        );
      },
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => row?.credit,
      cell: (row, index) => {
        return (
          <TextField
            size="small"
            name="credit"
            type="number"
            placeholder="Credit Amt."
            sx={{
              '& .MuiInputLabel-root': { color: 'white' },
              '& .MuiOutlinedInput-root': {
                '& > fieldset': { borderColor: 'white' },
              },
            }}
            value={row?.credit}
            onChange={(e) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    credit: e.target.value,
                  },
                  check: 'credit',
                })
              );
            }}
          />
        );
      },
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.description,
      cell: (row, index) => {
        return (
          <TextField
            fullWidth
            size="small"
            name="description"
            type="text"
            placeholder="Description"
            sx={styles}
            value={row?.description}
            onChange={(e) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    description: e.target.value,
                  },
                  check: 'description',
                })
              );
            }}
          />
        );
      },
    },
    {
      name: 'Party Type',
      sortable: false,
      omit: false,
      // width: '7%',
      cell: (row, index) => (
        <MuiSelect
          sx={{
            width: '100%',
            '.MuiAutocomplete-root': {
              width: '100%',
              '& .MuiInput-root': {
                border: 'none !important',
              },
              '& .MuiInputBase-root': {
                borderRadius: '0 !important',
                borderColor: 'white !important',
              },
            },
          }}
          name="party_type"
          value={row?.party_type}
          placeholder="Party Type"
          changeHandler={(newValue) => {
            dispatch(handleStatus(true));
            dispatch(
              handleJournal({
                item: {
                  index: index,
                  party_type: newValue,
                },
                check: 'party_type',
              })
            );
            dispatch(GetPartyBySearch({ party: newValue }))
              .unwrap()
              .then(({ data }) => {
                if (data.success) {
                  console.log('data?.data', data?.data);
                  dispatch(
                    handleJournal({
                      item: {
                        index: index,
                        party_list: data?.data,
                      },
                      check: 'party_list',
                    })
                  );
                }
              });
          }}
        >
          <MenuItem value="">Select Type</MenuItem>
          {party_type.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      ),
    },
    {
      name: 'Party',
      sortable: false,
      omit: false,
      // width: '20%',
      cell: (row, index) => {
        const data = journalItems.find((element) => element.key === row.key)?.party_list;

        return (
          <Autocomplete
            sx={{
              width: '100%',
              '.MuiAutocomplete-root': {
                width: '100%',
                '& .MuiInput-root': {
                  border: 'none !important', // Remove the border
                },
                '& .MuiInputBase-root': {
                  borderRadius: '0 !important', // Remove border-radius
                  borderColor: 'white !important', // Set the border color to white
                },
              },
            }}
            // fullWidth
            size="small"
            name="party_id"
            options={data || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableCloseOnSelect
            getOptionLabel={(option) => option?.name}
            value={row?.party_id || null}
            onChange={(_, newValue) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    party_id: newValue,
                  },
                  check: 'party_id',
                })
              );
            }}
            renderInput={(params) => <TextField {...params} placeholder="Party" />}
          />
        );
      },
    },
    {
      name: 'Cost Center',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return (
          <Autocomplete
            sx={{
              width: '100%',
              '.MuiAutocomplete-root': {
                width: '100%',
                '& .MuiInput-root': {
                  border: 'none !important', // Remove the border
                },
                '& .MuiInputBase-root': {
                  borderRadius: '0 !important', // Remove border-radius
                  borderColor: 'white !important', // Set the border color to white
                },
              },
            }}
            // fullWidth
            size="small"
            name="cost_center_id"
            options={costCenterList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            disableCloseOnSelect
            getOptionLabel={(option) => option?.cost_center_name}
            value={row?.cost_center_id || null}
            onChange={(_, newValue) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    cost_center_id: newValue,
                  },
                  check: 'cost_center_id',
                })
              );
            }}
            renderInput={(params) => <TextField {...params} placeholder="Cost Center" />}
          />
        );
      },
    },
    {
      name: 'Dimension Type',
      sortable: false,
      omit: false,
      // width: '7%',
      cell: (row, index) => (
        <MuiSelect
          sx={{
            width: '100%',
            '.MuiAutocomplete-root': {
              width: '100%',
              '& .MuiInput-root': {
                border: 'none !important',
              },
              '& .MuiInputBase-root': {
                borderRadius: '0 !important',
                borderColor: 'white !important',
              },
            },
          }}
          name="dimension_type"
          value={row?.dimension_type}
          placeholder="Party Type"
          changeHandler={(newValue) => {
            dispatch(handleStatus(true));
            dispatch(
              handleJournal({
                item: {
                  index: index,
                  dimension_type: newValue,
                },
                check: 'dimension_type',
              })
            );
            dispatch(GetDimantionBySearch({ party: newValue, search: userData.default_login_business_unit_id }))
              .unwrap()
              .then(({ data }) => {
                if (data) {
                  dispatch(
                    handleJournal({
                      item: {
                        index: index,
                        dimensionList: data?.data,
                      },
                      check: 'dimensionList',
                    })
                  );
                }
              });
          }}
        >
          <MenuItem value="">Select Dimension</MenuItem>
          {dimention_list.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      ),
    },
    {
      name: 'Dimension',
      sortable: false,
      omit: false,
      // width: '20%',
      cell: (row, index) => {
        const data = journalItems.find((element) => element.key === row.key)?.dimensionList;
        return (
          <Autocomplete
            sx={{
              width: '100%',
              '.MuiAutocomplete-root': {
                width: '100%',
                '& .MuiInput-root': {
                  border: 'none !important', // Remove the border
                },
                '& .MuiInputBase-root': {
                  borderRadius: '0 !important', // Remove border-radius
                  borderColor: 'white !important', // Set the border color to white
                },
              },
            }}
            // fullWidth
            size="small"
            name="dimension_id"
            options={data || []}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableCloseOnSelect
            getOptionLabel={(option) => option?.name}
            value={row?.dimension_id || null}
            onChange={(_, newValue) => {
              dispatch(handleStatus(true));
              dispatch(
                handleJournal({
                  item: {
                    index: index,
                    dimension_id: newValue,
                  },
                  check: 'dimension_id',
                })
              );
            }}
            renderInput={(params) => <TextField {...params} placeholder="Dimension" />}
          />
          // <SearchDimention
          //   party={row?.dimension_id}
          //   fetchData={(value) => {
          //     dispatch(handleStatus(true));
          //     dispatch(
          //       handleJournal({
          //         item: {
          //           index: index,
          //           dimension_id: value,
          //         },
          //         check: 'dimension_id',
          //       })
          //     );
          //   }}
          //   newList={dimantionList}
          //   editValue={row?.dimension_type}
          //   setValue={row?.dimension_id}
          // />
        );
      },
    },
    {
      name: <SettingsIcon />,
      cell: (row, index) => (
        <Tooltip
          placement="left"
          //  title={invoice_service_delete?.delete ? 'delete' : "you don't have permission"}
        >
          <IconButton
            disabled={journalItems.length <= 2 ? true : false}
            onClick={() => {
              handleRemove(row?.key);
            }}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <DeleteIcon size="small" />
          </IconButton>
        </Tooltip>
      ),
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];
  const CustomFooter = ({}) => {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px' }}>
        <div>
          <Button startIcon={<AddIcon />} onClick={handleAdd}>
            Add New
          </Button>
        </div>
      </div>
    );
  };

  return (
    <>
      <DataTable
        border
        dense
        fixedHeader
        columns={tableColums}
        data={journalItems}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeaderScrollHeight="300px"
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
        // conditionalRowStyles={conditionalRowStyles}
      />
      <CustomFooter />
    </>
  );
};

export default JournalEntryTable;

let party_type = ['Customer', 'Employee', 'Vendors'];
let dimention_list = ['Department', 'Location', 'Project', 'Employee'];

const customStyles = {
  headRow: {
    style: {
      borderTopStyle: 'solid',
      borderTopWidth: '1px',
      borderTopColor: '#f0f0f0',
      padding: '0px', // Remove padding
    },
  },
  headCells: {
    style: {
      border: 'none', // Remove the border
      '&:not(:last-of-type)': {
        borderRightStyle: 'solid',
        borderRightWidth: '1px',
        borderRightColor: '#f0f0f0',
        padding: '10px', // Remove padding
      },
      fontWeight: 'bold', // Make the text bold (strong)
      fontSize: '14px',
      color: 'black',
    },
  },
  cells: {
    style: {
      borderStyle: 'solid', // Add border on all sides
      borderWidth: '1px', // Set border width
      borderColor: '#f0f0f0', // Set border color
      '&:not(:last-of-type)': {
        borderRightStyle: 'solid',
        borderRightWidth: '1px',
        borderRightColor: '#f0f0f0',
        padding: '0px', // Remove padding
      },
    },
  },
};

const styles = {
  '& .MuiInputBase-root': {
    borderRadius: '0 !important',
    borderColor: 'white !important',
    padding: '0px !important',
  },
};
