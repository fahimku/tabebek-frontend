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
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useParams } from 'react-router-dom';
import { handleCashInvoiceStatus, handleInvPkgServices } from '../config/CashInvoiceSlice';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDiscountAmount, getDiscountPercent, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';

const InnerPackageServices = ({ selectedItem }) => {
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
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
      selector: (row) => fNumber(row?.discount) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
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
      omit: SOInvData?.patient_type === 'Insurance' ? false : true,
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
          data={selectedItem?.services}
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

const AddCashInvoiceAssignedItemTable = ({ tableData, setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    dispatch(handleCashInvoiceStatus(true));
    setValue('receipt_amount', 0);

    dispatch(
      handleInvPkgServices({
        check: 'qty',
        value: newValue <= row?.actual_quantity ? newValue : 1,
        index,
      })
    );
    dispatch(handleInvPkgServices({ check: 'calc', c_id: SOInvData?.patient_information?.country_id }));
  };

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.actual_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit is ${totalDisc}%.`);
    else {
      dispatch(handleCashInvoiceStatus(true));
      setValue('receipt_amount', 0);

      dispatch(
        handleInvPkgServices({
          check: 'discPercent',
          value: newValue > 100 ? 100 : newValue,
          index,
        })
      );
      dispatch(handleInvPkgServices({ check: 'calc', c_id: SOInvData?.patient_information?.country_id }));
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDiscAmt = parseFloat(row?.actual_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    if (itemMaxDiscAmt < totalDiscAmt) totalDiscAmt = itemMaxDiscAmt;

    if (newValue > totalDiscAmt) toast.warn(`Maximum discount Amount limit is ${totalDiscAmt}.`);
    else {
      dispatch(handleCashInvoiceStatus(true));
      setValue('receipt_amount', 0);

      dispatch(
        handleInvPkgServices({
          check: 'discAmt',
          value: newValue,
          index,
        })
      );
      dispatch(handleInvPkgServices({ check: 'calc', c_id: SOInvData?.patient_information?.country_id }));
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
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(handleCashInvoiceStatus(true));
    dispatch(
      handleInvPkgServices({
        check: 'discType',
        value: newValue,
        index,
      })
    );

    dispatch(
      handleInvPkgServices({
        check: 'calc',
        c_id: SOInvData?.patient_information?.country_id,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleInvPkgServices({
          check: 'remove',
          index: actionId?.index,
        })
      );
      dispatch(handleInvPkgServices({ check: 'calc', c_id: SOInvData?.patient_information?.country_id }));
      dispatch(handleCashInvoiceStatus(true));
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) =>
    (SOInvData?.patient_type === 'Insurance' && row?.approval_status === 'Completed') ||
    viewOnly ||
    !invoice_service_qty?.add;
  var is_so_return = state?.inv_section === 'So Return' || SOInvData?.section === 'So Return';

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={row?.type === 'Service' ? `SER - ${row?.code || ''}` : `PKG - ${row?.code || ''}` || ''}
        />
      ),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.price) : fNumber(row?.gross_amount) || 0),
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
      cell: (row, index) =>
        viewOnly || is_so_return ? (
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
          when: (row) => row?.quantity && !viewOnly && !is_so_return,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) =>
        viewOnly || is_so_return ? (
          row?.discount_type === '%' ? (
            `${row?.discount}(%)`
          ) : (
            `${row?.discount_amount}(AMT)`
          )
        ) : (
          <TableInputWrapper isStyle={row?.type === 'Package'}>
            <MuiTextField
              inputValue={Number(
                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
              ).toString()}
              type="number"
              disabled={row?.type === 'Package'}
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
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly && is_so_return,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
        {
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
          style: {
            padding: !is_so_return && '0',
            minWidth: '12rem',
          },
        },
      ],
    },
    {
      name: `${t('vat')}(%)`,
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || row?.vat;
        return row?.type === 'Service' ? tax : '-';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat) || 0,
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_exemption) || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: t('approval_status'),
      omit: SOInvData?.patient_type === 'Insurance' ? false : true,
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
      omit: viewOnly,
      cell: (row, index) => (
        <IconButton
          disabled={viewOnly || !invoice_service_qty?.add}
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

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  // const handleRowSelected = useCallback((state) => {
  //   console.log(state);
  //   if (state?.selectedCount > 0) calcFunc(state?.selectedRows);
  // }, []);

  // const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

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
          //   highlightOnHover
          //   pointerOnHover
          // expandableRows
          // expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          // expandableRowsComponent={ExpandedComponent}
          // onSelectedRowsChange={handleRowSelected}
          // selectableRows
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
        preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AddCashInvoiceAssignedItemTable;

// {
//   name: t('discount'),
//   sortable: false,
//   omit: false,
//   selector: (row) => row?.discount || 0,
//   cell: (row, index) =>
//     viewOnly ? (
//       row?.discount
//     ) : (
//       <TableInputWrapper isStyle={row?.type === 'Package'}>
//         <MuiTextField
//           inputValue={Number(getFixedAmount(row?.discount)).toString()}
//           type="number"
//           disabled={row?.type === 'Package'}
//           changehandler={(newValue) => handleDiscount(newValue, row, index)}
//         />
//       </TableInputWrapper>
//     ),
//   conditionalCellStyles: [
//     {
//       when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
//       style: {
//         padding: '0',
//       },
//     },
//   ],
// },
// {
//   name: t('discount_amt'),
//   sortable: false,
//   omit: false,
//   selector: (row) => row?.discount_amount || 0,
//   cell: (row, index) =>
//     viewOnly ? (
//       row?.discount_amount
//     ) : (
//       <TableInputWrapper isStyle={row?.type === 'Package'}>
//         <MuiTextField
//           inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
//           type="number"
//           disabled={row?.type === 'Package'}
//           changehandler={(newValue) => handleDiscAmount(newValue, row, index)}
//         />
//       </TableInputWrapper>
//     ),
//   conditionalCellStyles: [
//     {
//       when: (row) => (row?.discount_amount >= 0 || !row?.discount_amount) && !viewOnly,
//       style: {
//         padding: '0',
//       },
//     },
//   ],
// },
