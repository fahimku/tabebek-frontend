import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useLocation, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleCreditSOSelectedItems } from '../config/CreditServiceOrderSlice';
import MuiSelect from 'src/components/form/MuiSelect';

const InnerPackageServices = ({ selectedItem, isEdit }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { creditSelectedItems } = useSelector((state) => state.CreditServiceOrderSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_discount } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const handleInnerDiscount = (newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit on this Item is ${totalDisc}%.`);
    else {
      var findone = creditSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));

      dispatch(
        handleCreditSOSelectedItems({
          check: 'discInnerPercent',
          newValue: newValue,
          index,
          itemId: selectedItem?.id,
          pkgIndex: findone,
        })
      );

      dispatch(
        handleCreditSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsPatientShare: selectedPatientCredit?.patient_share,
          coInsMax: selectedPatientCredit?.maximum_payable,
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
      var findone = creditSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCreditSOSelectedItems({
          check: 'discInnerAmt',
          newValue: parseFloat(newValue),
          index,
          itemId: selectedItem?.id,
          pkgIndex: findone,
        })
      );

      dispatch(
        handleCreditSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsPatientShare: selectedPatientCredit?.patient_share,
          coInsMax: selectedPatientCredit?.maximum_payable,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handleInnerDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handleInnerDiscountAmt(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleInnerDiscType = (newValue, index) => {
    var findone = creditSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
    console.log({ findone });
    dispatch(handleServiceOrderStatus(true));

    dispatch(
      handleCreditSOSelectedItems({
        check: 'innerDiscType',
        newValue: newValue,
        index,
        pkgIndex: findone,
      })
    );

    dispatch(
      handleCreditSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsPatientShare: selectedPatientCredit?.patient_share,
        coInsMax: selectedPatientCredit?.maximum_payable,
      })
    );
  };
  const IsDisableDisc = !service_order_discount?.add;

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price?.toFixed(2) || 0,
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross',
      sortable: false,
      selector: (row) => row?.gross_amount?.toFixed(2) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) =>
        viewOnly ? (
          row?.discount_type === '%' ? (
            `${row?.discount}(%)`
          ) : (
            `${row?.discount_amount}(AMT)`
          )
        ) : (
          <TableInputWrapper isStyle={IsDisableDisc}>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              disabled={IsDisableDisc}
              changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
            />
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleInnerDiscType(newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          </TableInputWrapper>
        ),
      conditionalCellStyles: [
        {
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: 'VAT(%)',
      sortable: false,
      selector: (row) => row?.tax?.toFixed(2) || 0,
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      selector: (row) => row?.vat?.toFixed(2) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_exemption?.toFixed(2) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount?.toFixed(2) || 0,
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

const CreditSOAssignedItemsTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCreditSOSelectedItems({
        check: 'qty',
        newValue,
        index,
      })
    );

    dispatch(
      handleCreditSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientCredit?.maximum_payable,
        coInsPatientShare: selectedPatientCredit?.patient_share,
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
        handleCreditSOSelectedItems({
          check: 'discPercent',
          newValue: newValue,
          index,
        })
      );

      dispatch(
        handleCreditSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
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
        handleCreditSOSelectedItems({
          check: 'discAmt',
          newValue: newValue,
          index,
        })
      );

      dispatch(
        handleCreditSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handleDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handleDiscAmount(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(handleServiceOrderStatus(true));

    dispatch(
      handleCreditSOSelectedItems({
        check: 'discType',
        newValue: newValue,
        index,
      })
    );

    dispatch(
      handleCreditSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientCredit?.maximum_payable,
        coInsPatientShare: selectedPatientCredit?.patient_share,
      })
    );
  };

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCreditSOSelectedItems({
          check: 'remove',
          index: actionId?.index,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleCreditSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
        })
      );
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => viewOnly || !service_order_qty?.add;
  const IsDisableDisc = viewOnly || !service_order_discount?.add;
  const IsDisableDiscAmt = viewOnly || !service_order_discount?.add;
  // (billType === 'Insurance' && row?.approval_status === 'Completed') ||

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
      name: 'Bill Type',
      sortable: false,
      selector: (row) => row?.bill_type || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? row?.price?.toFixed(2) : row?.gross_amount?.toFixed(2) || 0),
      cell: (row, index) => {
        return viewOnly ? (
          row?.price
        ) : (
          <TableInputWrapper isStyle={row?.type !== 'Service'}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={row?.type !== 'Service'}
              // changehandler={(newValue) => handlePrice(newValue, index)}
            />
          </TableInputWrapper>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.price && !viewOnly,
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
      cell: (row, index) =>
        viewOnly ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={IsDisableQty(row)}>
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, row, index)}
            />
          </TableInputWrapper>
        ),
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity && !viewOnly,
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
      selector: (row) => row?.gross_amount?.toFixed(2) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) =>
        viewOnly ? (
          row?.discount_type === '%' ? (
            `${row?.discount}(%)`
          ) : (
            `${row?.discount_amount}(AMT)`
          )
        ) : (
          <TableInputWrapper isStyle={IsDisableDisc || row?.type === 'Package'}>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              disabled={IsDisableDisc || row?.type === 'Package'}
              changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
            />
            {row?.type !== 'Package' && (
              <Box className="discDropDown">
                <MuiSelect
                  label=""
                  name="discountType"
                  value={row?.discount_type || '%'}
                  changeHandler={(newValue) => handleDiscType(newValue, index)}
                >
                  {['%', 'AMT'].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Box>
            )}
          </TableInputWrapper>
        ),
      conditionalCellStyles: [
        {
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
          style: {
            padding: '0',
            minWidth: '10rem',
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
      selector: (row) => row?.vat_amount?.toFixed(2) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        console.log({ row });
        return (row?.vat_exemption + row?.ins_credit_vat_exempt)?.toFixed(2) || 0;
      },
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount?.toFixed(2) || 0,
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

export default CreditSOAssignedItemsTable;

// {
//   name: 'Disc.(%)',
//   sortable: false,
//   omit: false,
//   cell: (row, index) => (
//     <Box
//       sx={{
//         ':hover': {
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           border: IsDisableDisc || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
//           height: '100%',
//         },
//       }}
//     >
//       <MuiTextField
//         inputValue={Number(getFixedAmount(row?.discount)).toString()}
//         type="number"
//         disabled={IsDisableDisc || row?.type === 'Package'}
//         changehandler={(newValue) => handleDiscount(newValue, row, index)}
//       />
//     </Box>
//   ),
//   conditionalCellStyles: [
//     {
//       when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
//       style: {
//         padding: '0',
//       },
//     },
//   ],
// },
// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   omit: false,
//   cell: (row, index) => (
//     <Box
//       sx={{
//         ':hover': {
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           border: IsDisableDiscAmt || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
//           height: '100%',
//         },
//       }}
//     >
//       <MuiTextField
//         inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
//         type="number"
//         disabled={IsDisableDiscAmt || row?.type === 'Package'}
//         changehandler={(newValue) => handleDiscAmount(newValue, row, index)}
//       />
//     </Box>
//   ),
//   conditionalCellStyles: [
//     {
//       when: (row) => row?.discount_amount >= 0,
//       style: {
//         padding: '0',
//       },
//     },
//   ],
// },
