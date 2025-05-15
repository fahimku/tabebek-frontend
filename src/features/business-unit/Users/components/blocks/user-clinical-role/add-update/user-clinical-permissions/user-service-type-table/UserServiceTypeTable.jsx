import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const UserServiceTypeTable = ({ dataTable }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;

    // dispatch(
    //   handleInvPkgServices({
    //     check: 'qty',
    //     value: newValue <= row?.actual_quantity ? newValue : 1,
    //     index,
    //   })
    // );
  };

  const UserServiceType = ({ row, index }) => {
    const [search, setSearch] = useState('');
    // console.log(row?.warehouse_id);

    useEffect(() => {
      setSearch(row?.warehouse_id?.code ? `${row?.warehouse_id?.code || ''} - ${row?.warehouse_id?.name}` : '');
    }, [row?.warehouse_id]);

    const handleSelectedWarehouse = (newValue, index) => {
      //   dispatch(
      //     handleInvPkgServices({
      //       check: 'invWarehouse',
      //       value: newValue,
      //       index,
      //     })
      //   );
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="service_type"
          label=""
          list={apptServiceTypeList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => `${option?.name}` || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.service_type}
          changehandler={(newValue) => handleSelectedWarehouse(newValue, index)}
        />
      </TableInputWrapper>
    );
  };

  const handleDeleteRow = (row, index) => {};

  const tableColums = [
    {
      name: t('Service Type'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserServiceType row={row} index={index} />,
    },
    {
      name: t('Service'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => '<InvWareHouse row={row} index={index} />',
    },
    // {
    //   name: t('code'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => `SER - ${row?.service_information?.code || row?.code || '-'}`,
    // },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      wrap: true,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
      cell: (row, index) => {
        return (
          <TableInputWrapper isStyle={false}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={false}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), row, index)}
            />
          </TableInputWrapper>
        );
      },
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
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
          title=""
          columns={visibleColumns}
          data={dataTable || []}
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
        preDisabled={[t('Service Type'), t('Service'), t('desc'), t('price'), t('net_amt')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default UserServiceTypeTable;
