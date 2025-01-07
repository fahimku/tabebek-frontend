import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const SalesSelectedItemsTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty } = roleHasPermissionList;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const calcFunc = () => {
    // var coInsMax = 0;
    // var coInsPshare = 0;
    // if (watch('customer_id')?.bill_type === 'Cash') {
    //   coInsMax = 0;
    //   coInsPshare = 0;
    // }
    // if (watch('customer_id')?.bill_type === 'Credit') {
    //   coInsMax = watch('customer_id')?.patient_credit_information?.maximum_payable;
    //   coInsPshare = watch('customer_id')?.patient_credit_information?.patient_share;
    // }
    // if (watch('customer_id')?.bill_type === 'Insurance') {
    //   coInsMax = Number(SOInvData?.visit_information?.patient_max_payable || 0) - Number(SOInvData?.visit_payable || 0);
    //   coInsPshare = Number(SOInvData?.coinsurance_patient_share || 0);
    // }
    // dispatch(
    //   handleInvPkgServices({
    //     check: 'calc',
    //     c_id: SOInvData?.patient_information?.country_id,
    //     billType: watch('customer_id')?.bill_type,
    //     co_ins_max: coInsMax,
    //     co_ins_patient_share: coInsPshare,
    //   })
    // );
  };

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    // dispatch(handleCashInvoiceStatus(true));
    // setValue('receipt_amount', 0);

    // dispatch(
    //   handleInvPkgServices({
    //     check: 'qty',
    //     value: newValue <= row?.actual_quantity ? newValue : 1,
    //     index,
    //   })
    // );
    // calcFunc();
  };

  useEffect(() => {
    if (isConfirm) {
      //   dispatch(
      //     handleInvPkgServices({
      //       check: 'remove',
      //       index: actionId?.index,
      //     })
      //   );
      //   calcFunc();
      //   dispatch(handleCashInvoiceStatus(true));
      //   setIsConfirm(false);
      //   setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => viewOnly;

  const tableColums = [
    {
      name: t('#'),
      sortable: false,
      omit: false,
      cell: (_, index) => <CustomTableCell value={`${index + 1}.` || ''} />,
    },
    // {
    //   name: t('desc'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.english_description} />,
    //   selector: (row) => row?.english_description || '',
    // },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: t('Discount Amt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount_amount) || 0,
      cell: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: t('Before Vat Amt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_before_vat) || 0,
    },
    {
      name: t('Vat Amt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.tax) || 0,
    },
    {
      name: t('Patient Share'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.co_insurance) || 0,
    },
    // {
    //   name: t('Patient Vat Amt.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.vat_on_co_insurance) || 0,
    // },
    // {
    //   name: t('Patient Vat Exempt.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.vat_exemption_co_insurance) || 0,
    // },
    {
      name: t('Insurance Share'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.insurance_credit_receivable) || 0,
    },
    // {
    //   name: t('Insurance Vat Amt.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.vat_on_insurance_credit_receivable) || 0,
    // },
    // {
    //   name: t('Insurance Vat Exempt.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.vat_exemption_insurance_credit_receivable) || 0,
    // },
    {
      name: (
        <>
          <IconButton
            disabled={true}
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

export default SalesSelectedItemsTable;
