import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useLocation, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleSOSelectedItems } from '../config/CashServiceOrderSlice';

const InnerPackageServices = ({ selectedItem, isEdit }) => {
  const dispatch = useDispatch();
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { selectedItemsList } = useSelector((state) => state.CashServiceOrderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const handleInnerDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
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
          c_id: soPatient?.patient_id?.country_id,
        })
      );
    }
  };

  const handleInnerDiscountAmt = (newValue, row, index) => {
    if (newValue < 0) return;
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
          c_id: soPatient?.patient_id?.country_id,
          isDamt: true,
        })
      );
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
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
      selector: (row) => row?.discount || 0,
      cell: (row, index) => (
        <TableInputWrapper isStyle={isEdit}>
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscount(newValue, row, index)}
          />
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.discount_amount) || 0,
      cell: (row, index) => (
        <TableInputWrapper isStyle={isEdit}>
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscountAmt(newValue, row, index)}
          />
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || !row?.discount_amount,
          style: {
            padding: '0',
          },
        },
      ],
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

const ServiceOrderAssignedItemTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handlePrice = (newValue, index) => {
    if (newValue < 0) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'price',
        value: newValue,
        index,
      })
    );

    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
      })
    );
  };

  const handleQty = (newValue, index) => {
    if (newValue < 1) return;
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
        c_id: soPatient?.patient_id?.country_id,
      })
    );
  };

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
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
          c_id: soPatient?.patient_id?.country_id,
        })
      );
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;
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
          c_id: soPatient?.patient_id?.country_id,
          isDamt: true,
        })
      );
    }
  };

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
          c_id: soPatient?.patient_id?.country_id,
        })
      );
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => row?.service_type === 'Consultation' || viewOnly || !service_order_qty?.add;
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
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.price) : fNumber(row?.gross_amount) || 0),
      cell: (row, index) => {
        return (
          <TableInputWrapper isStyle={viewOnly || row?.type !== 'Service'}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={viewOnly || row?.type !== 'Service'}
              changehandler={(newValue) => handlePrice(newValue, index)}
            />
          </TableInputWrapper>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.price,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
      cell: (row, index) => {
        return (
          <TableInputWrapper isStyle={IsDisableQty(row)}>
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, index)}
            />
          </TableInputWrapper>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity,
          style: {
            padding: '0',
          },
        },
      ],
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
      selector: (row) => row?.discount || 0,
      cell: (row, index) => (
        <TableInputWrapper isStyle={IsDisableDisc || row?.type === 'Package'}>
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            type="number"
            disabled={IsDisableDisc || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscount(newValue, row, index)}
          />
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount || 0,
      cell: (row, index) => (
        <TableInputWrapper isStyle={IsDisableDiscAmt || row?.type === 'Package'}>
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={IsDisableDiscAmt || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscAmount(newValue, row, index)}
          />
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || !row?.discount_amount,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage;
        return row?.type === 'Service' ? tax : '-';
      },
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

  // const handleRowSelected = (state) => {
  //   // console.log(state.selectedRows);
  //   // setSelectedRows(state.selectedRows);
  // }

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const ExpandedComponent = useCallback(
    ({ data }) => <InnerPackageServices selectedItem={data} isEdit={viewOnly || !service_order_discount?.add} />,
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
