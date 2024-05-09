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
import { handleBillPackageService } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { useParams } from 'react-router-dom';
import { handleCashInvoiceStatus } from '../config/CashInvoiceSlice';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDiscountAmount, getDiscountPercent, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';

const InnerPackageServices = ({ selectedItem, billType }) => {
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

const AddCashInvoiceAssignedItemTable = ({ tableData, calcFunc, billType, viewOnly, setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  //   const { singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { isDeliveryNote } = useSelector((state) => state.CashInvoiceSlice);
  const {
    draft_invoice,
    approve_invoice,
    invoice_service_qty,
    invoice_service_description,
    invoice_service_discount,
    invoice_service_delete,
    invoice_add_item,
    invoice_add_service,
    invoice_add_package,
    invoice_print,
    invoice_paid_credit_company,
  } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, row, index) => {
    var value1 = parseFloat(newValue) || 0;
    Object.freeze(row);
    var fObj = { ...row };
    fObj.quantity = value1 > 0 && value1 <= row?.actual_quantity ? newValue : 1;
    var arr = [...tableData];
    arr[index] = fObj;
    setValue('receipt_amount', 0);
    calcFunc(arr);
    dispatch(handleCashInvoiceStatus(true));
  };

  const handleDiscount = (newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.actual_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit is ${totalDisc}%.`);
    else {
      Object.freeze(row);
      var fObj = { ...row };
      fObj.discount = newValue > 100 ? 100 : newValue;
      var arr = [...tableData];
      arr[index] = fObj;
      setValue('receipt_amount', 0);
      calcFunc(arr);
      dispatch(handleCashInvoiceStatus(true));
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    var itemMaxDiscAmt = parseFloat(row?.actual_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    if (itemMaxDiscAmt < userMaxDisc) totalDiscAmt = itemMaxDiscAmt;

    if (newValue > totalDiscAmt) toast.warn(`Maximum discount Amount limit is ${totalDiscAmt}.`);
    else {
      Object.freeze(row);
      var fObj = { ...row };
      var newDisc = getDiscountPercent(newValue, row?.quantity, row?.price);
      fObj.discount = newDisc;
      var arr = [...tableData];
      arr[index] = fObj;
      setValue('receipt_amount', 0);
      calcFunc(arr);
      dispatch(handleCashInvoiceStatus(true));
    }
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleBillPackageService({
          check: 'remove',
          index: actionId?.index,
        })
      );
      dispatch(handleCashInvoiceStatus(true));
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) =>
    (billType === 'Insurance' && row?.approval_status === 'Completed') ||
    viewOnly ||
    !invoice_service_qty?.add ||
    isDeliveryNote;

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: '0',
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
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
                border: viewOnly || isDeliveryNote || !invoice_service_qty?.add ? '' : '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              //   inputValue={Number(getFixedAmount(row?.quantity)).toString()}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, row, index)}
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
            // backgroundColor: '#e0e0e0',
          },
        },
        {
          when: (row) => row?.quantity >= 0,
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
              border: viewOnly ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            type="number"
            disabled={viewOnly}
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
              border: viewOnly ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={viewOnly}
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
        viewOnly || !invoice_service_qty?.add ? (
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

  const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} billType={billType} />;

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
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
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
        preDisabled={['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AddCashInvoiceAssignedItemTable;
