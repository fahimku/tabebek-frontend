import { Box, Grid } from '@mui/material';
import React, { useCallback } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { handleSOSelectedItems } from '../config/CashServiceOrderSlice';

const InnerPackageServices = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { selectedItemsList } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_order_qty } = roleHasPermissionList;

  const handleInnerQty = useCallback((newValue, index) => {
    var findone = selectedItemsList?.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(
      handleSOSelectedItems({
        check: 'innerQty',
        value: newValue,
        index,
        pkgIndex: findone,
      })
    );
  }, []);

  const IsDisableQty = (row) => !service_order_qty?.add;

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      grow: '3',
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Consume Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: IsDisableQty(row) ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.appt_qty)}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleInnerQty(newValue, index)}
            />
          </Box>
        ) : (
          row?.appt_qty
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
          style: {
            backgroundColor: '#f3f3f3',
          },
        },
        {
          when: (row) => row?.appt_qty || !row?.appt_qty,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.appt_qty || 0,
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.gray.light}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
        />
      </Box>
    </>
  );
};

const ServiceOrderAssignQtyModal = ({ open, close, tableData }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_order_qty } = roleHasPermissionList;

  const filteredData = tableData?.filter(
    (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
  );

  const handleQty = useCallback(
    (newValue, index) => {
      console.log(newValue, 'newValue');
      dispatch(
        handleSOSelectedItems({
          check: 'appQty',
          value: newValue,
          index,
        })
      );
    },
    [filteredData]
  );

  const IsDisableQty = (row) => !service_order_qty?.add || row.services?.length > 0;

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={row?.type === 'Service' ? `SER - ${row?.code || ''}` : `PKG - ${row?.code || ''}` || ''}
        />
      ),
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Consume Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: IsDisableQty(row) ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.appt_qty)}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, index)}
            />
          </Box>
        ) : (
          row?.appt_qty
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
          style: {
            backgroundColor: '#f3f3f3',
          },
        },
        {
          when: (row) => row?.appt_qty || !row?.appt_qty,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.appt_qty || 0,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <InnerPackageServices selectedItem={data} />, []);

  return (
    <>
      <MuiDialog open={open} close={close} title="Please adjust qty to linked appointment" size="md" height="30rem">
        <Grid container marginTop spacing={2}>
          <Grid item xs={12}>
            <Box sx={tableInputStyle}>
              <StyledDataTable
                title=""
                columns={tableColums}
                data={filteredData || []}
                direction="auto"
                responsive
                subHeaderAlign="right"
                fixedHeader
                expandableRows
                expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
                expandableRowsComponent={ExpandedComponent}
              />
            </Box>
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ServiceOrderAssignQtyModal;
