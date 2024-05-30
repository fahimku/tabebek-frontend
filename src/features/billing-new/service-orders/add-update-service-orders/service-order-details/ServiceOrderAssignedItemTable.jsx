import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { handleSOSelectedItems, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';

const InnerPackageServices = ({ selectedItem, billType, isEdit, c_id }) => {
  const dispatch = useDispatch();
  const { selectedItemsList } = useSelector((state) => state.ServiceOrderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const handleInnerDiscount = useCallback((newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit on this Item is ${totalDisc}%.`);
    else {
      var findone = selectedItemsList?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOSelectedItems({
          check: 'discInnerPercent',
          value: newValue,
          index,
          pkgIndex: findone,
        })
      );

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id,
        })
      );
    }
  }, []);

  const handleInnerDiscountAmt = useCallback((newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);

    if (itemMaxDiscAmt < totalDiscAmt) totalDiscAmt = itemMaxDiscAmt;

    if (parseFloat(newValue) > totalDiscAmt)
      toast.warn(`Maximum discount Amount limit on this Item is ${totalDiscAmt}.`);
    else {
      var findone = selectedItemsList?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOSelectedItems({
          check: 'discInnerAmt',
          value: parseFloat(newValue),
          index,
          pkgIndex: findone,
        })
      );

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id,
          isDamt: true,
        })
      );
    }
  }, []);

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
      name: 'Price',
      sortable: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross',
      sortable: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: isEdit ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            // inputValue={row?.discount}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: isEdit ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscountAmt(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      selector: (row) => fNumber(row?.tax) || 0,
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.vat) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_exemption) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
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

const ServiceOrderAssignedItemTable = ({ tableData, c_id, billType, viewOnly }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = useCallback((newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'qty',
        value: newValue,
        index,
      })
    );

    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id,
      })
    );
  }, []);

  const handleDiscount = useCallback((newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit on this Item is ${totalDisc}%.`);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOSelectedItems({
          check: 'discPercent',
          value: newValue,
          index,
        })
      );

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id,
        })
      );
    }
  }, []);

  const handleDiscAmount = useCallback((newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    if (itemMaxDiscAmt < userMaxDisc) totalDiscAmt = itemMaxDiscAmt;

    if (newValue > totalDiscAmt) toast.warn(`Maximum discount Amount limit on this Item is ${totalDiscAmt}.`);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOSelectedItems({
          check: 'discAmt',
          value: newValue,
          index,
        })
      );

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id,
          isDamt: true,
        })
      );
    }
  }, []);

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOSelectedItems({
          check: 'remove',
          index: actionId?.index,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id,
        })
      );
    }
  }, [isConfirm]);

  const IsDisableQty = (row) =>
    (billType === 'Insurance' && row?.approval_status === 'Completed') || viewOnly || !service_order_qty?.add;
  const IsDisableDisc = viewOnly || !service_order_discount?.add;
  const IsDisableDiscAmt = viewOnly || !service_order_discount?.add;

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
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.price) : fNumber(row?.gross_amount) || 0),
    },
    {
      name: 'Qty',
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
                border: viewOnly || !service_order_qty?.add ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              //   inputValue={Number(getFixedAmount(row?.quantity)).toString()}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, index)}
            />
          </Box>
        ) : (
          row?.quantity
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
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
      name: 'Gross',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: IsDisableDisc || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            type="number"
            disabled={IsDisableDisc || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: IsDisableDiscAmt || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={IsDisableDiscAmt || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscAmount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.tax) : '-'),
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_exemption) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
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
      cell: (row, index) =>
        viewOnly ? (
          ''
        ) : (
          <IconButton
            onClick={() => {
              setActionId({
                index,
                row,
              });
              setOpenDelete(true);
            }}
          >
            <DeleteIcon />
          </IconButton>
        ),
      allowOverflow: true,
      button: true,
    },
  ];

  // const handleRowSelected = useCallback((state) => {
  //   // console.log(state.selectedRows);
  //   // setSelectedRows(state.selectedRows);
  // }, []);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const ExpandedComponent = useCallback(
    ({ data }) => (
      <InnerPackageServices
        selectedItem={data}
        billType={billType}
        isEdit={viewOnly || !service_order_discount?.add}
        c_id={c_id}
      />
    ),
    [viewOnly, service_order_discount?.add]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };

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
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
          // onSelectedRowsChange={handleRowSelected}
          // selectableRows
          // selectableRowsComponent={Checkbox}
          // selectableRowsComponentProps={selectProps}
        />
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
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

export default ServiceOrderAssignedItemTable;
// if (isConfirm && service_order_add_item?.delete) {
//   var itemType = actionId?.row?.type;
//   const body = {
//     id: itemType === 'Service' ? actionId?.row?.order_item_id : actionId?.row?.order_package_id,
//     service_order_id: id,
//     type: itemType,
//     delete_reason: '',
//     delete_comment: '',
//   };
//   if (actionId?.row?.order_item_id || actionId?.row?.order_package_id) {
//     dispatch(DeleteServiceOrder(body))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           dispatch(handleServiceOrderStatus(true));
//           dispatch(
//             handleSOSelectedItems({
//               check: 'remove',
//               index: actionId?.index,
//             })
//           );
//           setIsConfirm(false);
//           setOpenDelete(false);
//           setActionId(null);
//         }
//       });
//   } else {
//     dispatch(handleServiceOrderStatus(true));
//     dispatch(
//       handleSOSelectedItems({
//         check: 'remove',
//         index: actionId?.index,
//       })
//     );
//     setIsConfirm(false);
//     setOpenDelete(false);
//     setActionId(null);
//   }
// }
