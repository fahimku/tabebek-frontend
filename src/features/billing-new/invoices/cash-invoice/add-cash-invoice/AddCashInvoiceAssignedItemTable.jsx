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
import { handleCashInvoiceStatus, handleInvPkgServices } from '../config/CashInvoiceSlice';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDiscountAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import SelectedServicesTable from 'src/features/business-unit/Users/components/blocks/user-clinical-role/add-update/user-clinical-permissions/user-service-permissions/SelectedServicesTable';

const AddCashInvoiceAssignedItemTable = ({ setValue, watch }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty } = roleHasPermissionList;
  const { selectedInvServices } =
    useSelector((state) => state.CashInvoiceSlice);



  // console.log(selectedInvServices)
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
  // console.log(SOInvData)
  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const calcFunc = () => {
    var coInsMax = 0;
    var coInsPshare = 0;
    if (watch('customer_id')?.bill_type === 'Cash') {
      coInsMax = 0;
      coInsPshare = 0;
    }
    if (watch('customer_id')?.bill_type === 'Credit') {
      coInsMax = SOInvData?.credit_customer_information?.maximum_payable || 0;
      coInsPshare = SOInvData?.credit_customer_information?.patient_share || 0;
    }
    if (watch('customer_id')?.bill_type === 'Insurance') {
      coInsMax = Number(SOInvData?.visit_information?.patient_max_payable || 0) - Number(SOInvData?.visit_payable || 0);
      coInsPshare = Number(SOInvData?.coinsurance_patient_share || 0);
    }
    dispatch(
      handleInvPkgServices({
        check: 'calc',
        c_id: SOInvData?.patient_information?.country_id,
        billType: watch('customer_id')?.bill_type,
        co_ins_max: coInsMax,
        co_ins_patient_share: coInsPshare,
        type: SOInvData?.patient_information?.id_type,
      })
    );
  };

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
    calcFunc();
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
      calcFunc();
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
      calcFunc();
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

    calcFunc();
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleInvPkgServices({
          check: 'remove',
          index: actionId?.index,
        })
      );

      calcFunc();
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
      cell: (row) => <CustomTableCell nocolor value={`${row?.code || ''}` || ''} />,
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell nocolor value={row?.english_description} />,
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
      cell: (row, index) =>
        viewOnly || is_so_return ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={IsDisableQty(row)}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(parseInt(Math.floor((newValue))), row, index)}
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
      selector: (row) => (row?.discount_type === '%' ? `${row?.discount} %` : `${row?.discount_amount} Amt.` || 0),
      cell: (row) => (row?.discount_type === '%' ? `${row?.discount} %` : `${row?.discount_amount} Amt.` || 0),
      // cell: (row, index) =>
      //   viewOnly || is_so_return ? (
      //     row?.discount_type === '%' ? (
      //       `${row?.discount || 0}(%)`
      //     ) : (
      //       `${row?.discount_amount || 0}(AMT)`
      //     )
      //   ) : (
      //     <TableInputWrapper isStyle={row?.type === 'Package'}>
      //       <MuiTextField
      //         inputValue={Number(
      //           getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
      //         ).toString()}
      //         type="number"
      //         disabled={row?.type === 'Package'}
      //         changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
      //       />
      //       {row?.type !== 'Package' && (
      //         <Box className="discDropDown">
      //           <MuiSelect
      //             label=""
      //             name="discountType"
      //             value={row?.discount_type || '%'}
      //             changeHandler={(newValue) => handleDiscType(newValue, index)}
      //           >
      //             {['%', 'AMT'].map((option) => (
      //               <MenuItem key={option} value={option}>
      //                 {option}
      //               </MenuItem>
      //             ))}
      //           </MuiSelect>
      //         </Box>
      //       )}
      //     </TableInputWrapper>
      //   ),
      // conditionalCellStyles: [
      //   {
      //     when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly && is_so_return,
      //     style: {
      //       padding: '0',
      //       minWidth: '12rem',
      //     },
      //   },
      //   {
      //     when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
      //     style: {
      //       padding: !is_so_return && '0',
      //       minWidth: '12rem',
      //     },
      //   },
      // ],
    },
    {
      name: `${t('vat')}(%)`,
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || row?.vat;
        return row?.type === 'Service' || row?.service_type === 'Service' || row?.service_type === 'Consultation'
          ? tax
          : '-';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => {
        // console.log({ row });
        return fNumber(row?.vat) || 0;
      },
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => {
        // console.log(row)
        return fNumber(SOInvData?.vat_exemption_status ? (SOInvData?.bill_type === "Credit" ? row?.ins_credit_vat_amount + row?.vat_exemption : row?.vat_exemption || 0) : 0) || 0
      }
      ,
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: t('approval_status'),
      omit: SOInvData?.bill_type === 'Insurance' ? false : true,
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

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={selectedInvServices || []}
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

export default AddCashInvoiceAssignedItemTable;
