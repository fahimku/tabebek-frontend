import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { handleDeliveryNoteServiceTable, handleDeliveryNoteStatus } from '../../config/DeliveryNoteSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import { getFixedAmount } from 'src/constants/helper';

const DeliveryNoteAssignedItemTable = ({ tableData, viewOnly }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, row, index) => {
    // console.log(row);
    var qtyRemain = Number(row?.actual_quantity || 0) - Number(row?.delivery_note_quantity || 0);
    var qtyRestict = qtyRemain;
    // var qtyRestict = qtyRemain >= Number(row?.qtyMain) ? Number(row?.qtyMain) : 0;
    // console.log({ row, qtyRemain, qtyRestict });
    dispatch(handleDeliveryNoteStatus(true));
    dispatch(
      handleDeliveryNoteServiceTable({
        check: 'changQty',
        newValue: newValue >= qtyRestict ? qtyRestict : newValue,
        index,
        item: row,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: '0',
      selector: (row) => `SER - ${row?.code}`,
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: '3',
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: viewOnly ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              type="number"
              disabled={viewOnly}
              inputValue={Number(getFixedAmount(row?.quantity)).toString()}
              changehandler={(newValue) => handleQty(newValue, row, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity,
          style: {
            backgroundColor: '#e0e0e0',
          },
        },
        {
          when: (row) => row?.quantity,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Net Amt.',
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
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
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

export default DeliveryNoteAssignedItemTable;
