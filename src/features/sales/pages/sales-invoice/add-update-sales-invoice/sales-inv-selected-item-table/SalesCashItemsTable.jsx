import { useEffect, useState } from 'react';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSelect from 'src/components/form/MuiSelect';
import { getItemCode } from 'src/utils/formateStrings';
import { handleSaleInvStatus, handleSalesInvTableData } from '../../config/SalesInvoiceSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetProductValutionMethod } from '../../../../../billing-new/invoices/cash-invoice/config/CashInvoiceApi';

const SalesCashItemsTable = ({ tableData, watch }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  //   const { service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

  const companyType = watch('customer_id')?.company_type;
  const patientInfo = watch('patient_id');

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableCalcFunc = () => {
    dispatch(handleSaleInvStatus(true));
    dispatch(
      handleSalesInvTableData({
        check: 'salesCalc',
        customerArr: [watch('customer_id')],
        companyType,
        type: patientInfo?.id_type,
      })
    );
  };

  const handlePrice = (newValue, index) => {
    if (newValue < 1) return;
    dispatch(
      handleSalesInvTableData({
        check: 'price',
        index,
        value: newValue,
      })
    );
    tableCalcFunc();
  };

  const handleQty = (newValue, index) => {
    if (newValue <= 0) return;

    dispatch(
      handleSalesInvTableData({
        check: 'qty',
        index,
        value: newValue,
      })
    );
    tableCalcFunc();
  };

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    var msgStr = `Maximum discount limit allowed to you is ${totalDisc}%.`;
    if (itemMaxDisc < userMaxDisc) {
      totalDisc = itemMaxDisc;
      msgStr = `Maximum discount limit on this Item is ${totalDisc}%.`;
    }

    if (newValue > totalDisc) toast.warn(msgStr);
    else {
      dispatch(
        handleSalesInvTableData({
          check: 'disc',
          index,
          value: newValue,
        })
      );
      tableCalcFunc();
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;
    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (newValue > totalDiscAmt) toast.warn(msgStr);
    else {
      dispatch(
        handleSalesInvTableData({
          check: 'disc_amt',
          index,
          value: newValue,
        })
      );
      tableCalcFunc();
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');
      handleDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');
      handleDiscAmount(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(
      handleSalesInvTableData({
        check: 'disc_type',
        index,
        value: newValue,
      })
    );
    tableCalcFunc();
  };

  const handleUnitType = (newValue, index, row) => {
    var findOne = row?.unit_types?.find((j) => j?.unit_type === newValue);
    dispatch(
      handleSalesInvTableData({
        check: 'unit_type',
        index,
        value: findOne,
      })
    );
    tableCalcFunc();
  };

  const handleDeleteRow = (row, index) => {
    dispatch(
      handleSalesInvTableData({
        check: 'delete',
        index,
      })
    );
    tableCalcFunc();
  };

  const InvWareHouse = ({ row, index }) => {
    const [search, setSearch] = useState('');

    useEffect(() => {
      setSearch(row?.warehouse_id?.code ? `${row?.warehouse_id?.code || ''} - ${row?.warehouse_id?.name}` : '');
    }, [row?.warehouse_id]);

    const handleSelectedWarehouse = (newValue, index) => {
      dispatch(handleSaleInvStatus(true));
      dispatch(
        handleSalesInvTableData({
          check: 'invWarehouse',
          index,
          value: newValue,
        })
      );
    };

    return viewOnly ? (
      row?.warehouse_id?.code ? (
        `${row?.warehouse_id?.code || ''} - ${row?.warehouse_id?.name}`
      ) : (
        ''
      )
    ) : (
      <TableInputWrapper isStyle={true}>
        <MuiAutoComplete
          name="warehouse_id"
          label=""
          disabled={viewOnly || row?.type !== 'Product'}
          list={row?.product_warehouse || []}
          isOptionEqualToValue={(option, value) => option?.warehouse_id === value?.warehouse_id}
          getOptionLabel={(option) => (option?.code ? `${option?.code || ''} - ${option?.name}` : '')}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.warehouse_id}
          changehandler={(newValue) => handleSelectedWarehouse(newValue, index)}
          renderOption={(props, option) => {
            return (
              <li {...props}>
                <Typography component="p" fontSize="14px" fontWeight="500">
                  {`${option?.code || ''} - ${option?.name}`}
                  <br />
                  <Typography
                    component="span"
                    fontSize="12px"
                  >{`Actual Qty : ${option?.product_quantity || 0}`}</Typography>
                </Typography>
              </li>
            );
          }}
        />
      </TableInputWrapper>
    );
  };

  const handleQtyBlur = (newValue, row, index) => {
    if (row?.type === 'Product') {
      if (!row?.warehouse_id?.warehouse_id) toast.warn("This product don't have warehouse");
      else if (!row?.valuation_method) toast.warn("This product don't have Valuation method");
      else {
        const body = {
          product_id: row?.product_id || row?.id,
          warehouse_id: row?.warehouse_id?.warehouse_id,
          business_unit_id: watch('business_unit_id')?.id || '',
          valuation_method: row?.valuation_method,
          quantity: newValue,
        };
        dispatch(GetProductValutionMethod(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handleSalesInvTableData({
                  check: 'stockLPrice',
                  value: data?.data?.price,
                  index,
                })
              );
            }
            // else {
            //   handleQty(row?.warehouse_id?.product_quantity, row, index);
            // }
          });
      }
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => {
        return <CustomTableCell value={getItemCode(row?.type || '', row?.code)} />;
      },
      selector: (row) => getItemCode(row?.type || '', row?.code),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      wrap: true,
      selector: (row) => row?.english_description || row?.product_name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => fNumber(row?.price) || 0,
      cell: (row, index) => {
        var IsDisableUT = viewOnly || row?.type !== 'Product';
        return (
          <TableInputWrapper isStyle={IsDisableUT}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={viewOnly}
              changehandler={(newValue) => handlePrice(newValue, index)}
            />
            {row?.type === 'Product' && (
              <Box className="discDropDown">
                {viewOnly ? (
                  row?.unit_type?.unit_type
                ) : (
                  <MuiSelect
                    label=""
                    name="discountType"
                    disabled={IsDisableUT}
                    value={row?.unit_type?.unit_type || ''}
                    changeHandler={(newValue) => handleUnitType(newValue, index, row)}
                  >
                    {row?.unit_types?.map((option) => (
                      <MenuItem key={option?.unit_type_id} value={option?.unit_type}>
                        {option?.unit_type}
                      </MenuItem>
                    ))}
                  </MuiSelect>
                )}
              </Box>
            )}
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => row?.quantity || 0,
      cell: (row, index) => {
        return viewOnly ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={true}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={false}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), index)}
              handleBlur={(newValue) => handleQtyBlur(newValue, row, index)}
            />
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'Gross',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc = viewOnly;
        return (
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
                disabled={IsDisableDisc}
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
          </TableInputWrapper>
        );
      },
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || 0;
        return tax;
      },
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        return fNumber(row?.vat) || 0;
      },
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        return fNumber(row?.vat_exemption || 0);
      },
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: t('Warehouse'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <InvWareHouse row={row} index={index} />,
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
        <IconButton disabled={viewOnly} onClick={() => handleDeleteRow(row, index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];
  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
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

export default SalesCashItemsTable;
