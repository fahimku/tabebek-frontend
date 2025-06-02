import React, { useEffect, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { useDispatch } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLocation } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetBUUsers } from '../../config/TabebekPatientSettingsApi';
import { useSelector } from 'react-redux';
import PasswordStrengthDropdown from 'src/components/ui/PasswordStrengthDropdown';
import { handlePCUsersTable } from '../../config/TabebekPatientSettingSlice';

const PCSelectedUsersTable = ({ tableData, mainIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { buUsersList } = useSelector((state) => state.TabebekPatientSettingSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  useEffect(() => {
    if (buUsersList?.length === 0 && buID) {
      dispatch(GetBUUsers(buID));
    }
  }, [buID, buUsersList, dispatch]);

  const handleDeleteRow = (row, index) => {
    dispatch(
      handlePCUsersTable({
        check: 'DELETE',
        index: mainIndex,
        itemIndex: index,
      })
    );
  };

  const UsersDropdown = ({ row, index }) => {
    const [search, setSearch] = useState(row?.user_id?.name || '');

    useEffect(() => {
      setSearch(row?.user_id?.name || '');
    }, [row?.user_id?.name]);

    const handleDocOpen = () => {};

    const handleUserObj = (newValue, index) => {
      dispatch(
        handlePCUsersTable({
          check: 'USER_ID',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );
    };

    return (
      <TableInputWrapper isStyle={false} sx={{ width: '100%' }}>
        <MuiAutoComplete
          name="users"
          label=""
          disableClearable={true}
          list={buUsersList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.user_id || null}
          changehandler={(newValue) => handleUserObj(newValue, index)}
          onOpen={() => handleDocOpen()}
        />
      </TableInputWrapper>
    );
  };

  const UsersPassword = ({ row, index }) => {
    const [password, setPassword] = useState(row?.duration || '');

    useEffect(() => {
      setPassword(row?.duration || '');
    }, [row?.duration]);

    const handleDocOpen = () => {
      if (buUsersList?.length === 0 && buID) {
        dispatch(GetBUUsers(buID));
      }
    };

    const handleUserObj = (newValue, index) => {
      dispatch(
        handlePCUsersTable({
          check: 'MAIN_DURATION',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );
    };

    return (
      <TableInputWrapper isStyle={false} sx={{ width: '100%' }}>
        <PasswordStrengthDropdown value={password} onChange={setPassword} label="" />
      </TableInputWrapper>
    );
  };

  const tableColums = [
    {
      name: 'User',
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UsersDropdown row={row} index={index} />,
    },
    {
      name: 'Password',
      sortable: false,
      omit: false,
      minWidth: '13rem',
      cell: (row, index) => <UsersPassword row={row} index={index} />,
    },
    {
      name: 'Expiry Date',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      cell: (row, index) => <UsersPassword row={row} index={index} />,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: false,
      cell: (row, index) => (
        <IconButton onClick={() => handleDeleteRow(row, index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=" "
          columns={visibleColumns}
          data={tableData || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
        />
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PCSelectedUsersTable;
