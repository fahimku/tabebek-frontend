import React, { useEffect, useState } from 'react';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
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
import { handleSaleCNStatus, handleSalesCNTableData } from '../../config/SalesCNSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getFixedAmount } from '../../../../../../../constants/helper';
import MuiSelect from 'src/components/form/MuiSelect';

const SalesCNSelectedItemsTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty } = roleHasPermissionList;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([t('Insurance Vat Amt.'), t('Insurance Vat Exempt.')]);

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

  const handleDesc = (newValue, index) => {
    dispatch(handleSaleCNStatus(true));
    dispatch(
      handleSalesCNTableData({
        check: 'desc',
        value: newValue,
        index,
      })
    );
  };

  const handlePrice = (newValue, index) => {
    dispatch(handleSaleCNStatus(true));
    dispatch(
      handleSalesCNTableData({
        check: 'price',
        value: newValue,
        index,
      })
    );
  };

  const handleQty = (newValue, index) => {
    if (newValue < 1) return;
    dispatch(handleSaleCNStatus(true));
    dispatch(
      handleSalesCNTableData({
        check: 'qty',
        value: newValue,
        index,
      })
    );
    // calcFunc();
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
      dispatch(handleSaleCNStatus(true));
      dispatch(
        handleSalesCNTableData({
          check: 'delete',
          index: actionId?.index,
        })
      );
      dispatch(
        handleSalesCNTableData({
          check: 'reset',
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      width: '10rem',
      cell: (row, index) =>
        viewOnly ? (
          row?.code
        ) : (
          <TableInputWrapper isStyle={false}>
            <MuiTextField inputValue={row?.code} changehandler={(newValue) => handleDesc(newValue, index)} />
          </TableInputWrapper>
        ),
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.code && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
      selector: (row) => row?.code || '',
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      width: '10rem',
      cell: (row, index) =>
        viewOnly ? (
          row?.english_description
        ) : (
          <TableInputWrapper isStyle={false}>
            <MuiTextField
              inputValue={row?.english_description}
              changehandler={(newValue) => handleDesc(newValue, index)}
            />
          </TableInputWrapper>
        ),
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.english_description && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      width: '10rem',
      cell: (row, index) =>
        viewOnly ? (
          row?.price
        ) : (
          <TableInputWrapper isStyle={false}>
            <MuiTextField inputValue={row?.price} changehandler={(newValue) => handlePrice(newValue, index)} />
          </TableInputWrapper>
        ),
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.price && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
      selector: (row) => row?.price || '',
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      width: '10rem',
      cell: (row, index) =>
        viewOnly ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={false}>
            <MuiTextField inputValue={row?.quantity} changehandler={(newValue) => handleQty(newValue, index)} />
          </TableInputWrapper>
        ),
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.price && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
      selector: (row) => row?.price || '',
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
      cell: (row, index) =>
        viewOnly ? (
          row?.discount_type === '%' ? (
            `${row?.discount || 0}(%)`
          ) : (
            `${row?.discount_amount || 0}(AMT)`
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
      selector: (row) => (row?.discount_type === '%' ? `${row?.discount} %` : `${row?.discount_amount} Amt.` || 0),
      conditionalCellStyles: [
        {
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
        {
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
      ],
    },
    {
      name: t('Before Vat Amt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_before_vat) || 0,
    },
    {
      name: t('Insurance Share'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.insurance_credit_receivable) || 0,
    },
    {
      name: t('Insurance Vat Amt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_on_insurance_credit_receivable) || 0,
    },
    {
      name: t('Insurance Vat Exempt.'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_exemption_insurance_credit_receivable || 0) || 0,
    },
    {
      name: t('Net Amt.'),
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
      omit: viewOnly,
      cell: (row, index) => (
        <IconButton
          disabled={viewOnly}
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
        preDisabled={[t('#'), t('desc'), t('price'), t('qty'), t('gross_amt'), t('Discount Amt.')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default SalesCNSelectedItemsTable;
