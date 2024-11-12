import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { HtmlTooltip, StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleSOCashLogs, handleSOSelectedItems } from '../config/CashServiceOrderSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { SoItemMoveBulk } from '../config/CashServiceOrderApi';

import MuiSelect from 'src/components/form/MuiSelect';
import InnerInvestigations from './InnerInvestigations';

const InnerPackageServices = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { singleServiceOrderObj, selectedItemsList } = useSelector((state) => state.CashServiceOrderSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_order_discount } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;
  const IsDisableDisc = !service_order_discount?.add;
  // const IsDisableDiscAmt = !service_order_discount?.add;

  const handlePrice = (newValue, index) => {
    if (newValue < 1) return;
    var findone = selectedItemsList?.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'innerPrice',
        value: newValue,
        index,
        pkgIndex: findone,
      })
    );
    if (singleServiceOrderObj?.bill_services[findone]?.code && id) {
      dispatch(
        handleSOCashLogs({
          check: 'addUpdate',
          id: `price_${findone}_${index}`,
          newLog: `Changed Package PKG-${singleServiceOrderObj?.bill_services[findone]?.code}, service SER-${singleServiceOrderObj?.bill_services[findone]?.services[index]?.code} value of Price from ${singleServiceOrderObj?.bill_services[findone]?.services[index]?.price} to ${newValue}`,
        })
      );
    }

    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
      })
    );
  };

  const handleInnerDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    // console.log({ itemMaxDisc, userMaxDisc });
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
      if (singleServiceOrderObj?.bill_services[findone]?.code && id) {
        dispatch(
          handleSOCashLogs({
            check: 'addUpdate',
            id: `discount_${findone}_${index}`,
            newLog: `Changed Package PKG-${singleServiceOrderObj?.bill_services[findone]?.code}, service SER-${singleServiceOrderObj?.bill_services[findone]?.services[index]?.code} value of Discount from ${singleServiceOrderObj?.bill_services[findone]?.services[index]?.discount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
        })
      );
    }
  };

  const handleInnerDiscountAmt = (newValue, row, index) => {
    console.log({ row });
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    // parseFloat(row?.max_discount) || 0 changed 10-09-24
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    console.log({ idsfasfd: totalDiscAmt });

    if (itemMaxDiscAmt < totalDiscAmt) totalDiscAmt = itemMaxDiscAmt;
    console.log({ itemMaxDiscAmt, totalDiscAmt });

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

      if (singleServiceOrderObj?.bill_services[findone]?.code && id) {
        dispatch(
          handleSOCashLogs({
            check: 'addUpdate',
            id: `discount_${findone}_${index}`,
            newLog: `Changed Package PKG-${singleServiceOrderObj?.bill_services[findone]?.code}, service SER-${singleServiceOrderObj?.bill_services[findone]?.services[index]?.code} value of Discount Amount from ${singleServiceOrderObj?.bill_services[findone]?.services[index]?.discount_amount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');
      handleInnerDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');
      handleInnerDiscountAmt(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleInnerDiscType = (newValue, index) => {
    var findone = selectedItemsList?.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'innerDiscType',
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
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => row?.price?.toFixed(2) || 0,
      // cell: (row, index) => {
      //   return viewOnly ? (
      //     row?.price
      //   ) : (
      //     <TableInputWrapper isStyle={false}>
      //       <MuiTextField
      //         inputValue={Number(getFixedAmount(row?.price)).toString()}
      //         type="number"
      //         changehandler={(newValue) => handlePrice(newValue, index)}
      //       />
      //     </TableInputWrapper>
      //   );
      // },
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.price && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: t('gross_amt'),
      sortable: false,
      selector: (row) => row?.gross_amount?.toFixed(2) || 0,
    },
    {
      name: t('discount'),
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
            minWidth: '12rem',
          },
        },
      ],
    },
    {
      name: `${t('vat')}(%)`,
      sortable: false,
      selector: (row) => row?.tax?.toFixed(2) || 0,
    },
    {
      name: t('vat_amt'),
      sortable: false,
      selector: (row) => row?.vat?.toFixed(2) || 0,
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_exemption?.toFixed(2) || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => row?.net_amount?.toFixed(2) || 0,
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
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

const ServiceOrderAssignedItemTable = ({ tableData, handleSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { singleServiceOrderObj, cashPkgDetails } = useSelector((state) => state.CashServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  const isMoveWithInv = logedInBUObj?.setting?.allow_bulk_wihtout_invoice;
  const isMoveWithPayment = logedInBUObj?.setting?.allow_bulk_without_payment;

  // console.log(singleServiceOrderObj);
  const isChecked =
    singleServiceOrderObj?.status === 'To Bill' ||
    singleServiceOrderObj?.status === 'To Deliver' ||
    singleServiceOrderObj?.status === 'To Deliver and Bill' ||
    singleServiceOrderObj?.status === 'Completed';

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [toggledClearRows, setToggleClearRows] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  useEffect(() => {
    setToggleClearRows(!toggledClearRows);
  }, [viewOnly && isChecked]);

  const handlePrice = (newValue, index) => {
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'price',
        value: newValue,
        index,
      })
    );
    if (singleServiceOrderObj?.bill_services[index]?.code && id) {
      dispatch(
        handleSOCashLogs({
          check: 'addUpdate',
          id: `price_${index}`,
          newLog: `Changed service SER-${singleServiceOrderObj?.bill_services[index]?.code} value of Price from ${singleServiceOrderObj?.bill_services[index]?.price} to ${newValue}`,
        })
      );
    }

    dispatch(
      handleSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
      })
    );
  };

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'qty',
        value: newValue,
        index,
      })
    );
    if (singleServiceOrderObj?.bill_services[index]?.code && id) {
      var srCode = row?.service_type === 'Package' || row?.type === 'Package' ? 'PKG' : 'SER';
      dispatch(
        handleSOCashLogs({
          check: 'addUpdate',
          id: `qty_${index}`,
          newLog: `Changed ${row?.service_type || row?.type} ${srCode}-${singleServiceOrderObj?.bill_services[index]?.code} value of Qty from ${singleServiceOrderObj?.bill_services[index]?.quantity} to ${newValue}`,
        })
      );
    }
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
      if (singleServiceOrderObj?.bill_services[index]?.code && id) {
        dispatch(
          handleSOCashLogs({
            check: 'addUpdate',
            id: `discount_${index}`,
            newLog: `Changed service SER-${singleServiceOrderObj?.bill_services[index]?.code} value of Discount from ${singleServiceOrderObj?.bill_services[index]?.discount} to ${newValue}`,
          })
        );
      }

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
    if (itemMaxDiscAmt < totalDiscAmt) totalDiscAmt = itemMaxDiscAmt;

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
      if (singleServiceOrderObj?.bill_services[index]?.code && id) {
        dispatch(
          handleSOCashLogs({
            check: 'addUpdate',
            id: `discount_amount_${index}`,
            newLog: `Changed service SER-${singleServiceOrderObj?.bill_services[index]?.code} value of Discount Amount from ${singleServiceOrderObj?.bill_services[index]?.discount_amount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
        })
      );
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
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOSelectedItems({
        check: 'discType',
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

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      dispatch(handleServiceOrderStatus(true));
      if (singleServiceOrderObj?.bill_services[actionId?.index]?.code && id) {
        var srCode = actionId?.row?.type === 'Package' ? 'PKG' : 'SER';
        dispatch(
          handleSOCashLogs({
            check: 'addUpdate',
            id: `delete_item_${actionId?.index}`,
            newLog: `${actionId?.row?.type} ${srCode}-${singleServiceOrderObj?.bill_services[actionId?.index]?.code} deleted`,
          })
        );
      }
      dispatch(
        handleSOSelectedItems({
          check: 'remove',
          index: actionId?.index,
        })
      );

      dispatch(
        handleSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => !service_order_qty?.add;
  // row?.service_type === 'Consultation' || waheed sir removed this condition
  const IsDisableDisc = !service_order_discount?.add;
  // const IsDisableDiscAmt = !service_order_discount?.add;

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.type === 'Service' ? `${t('ser')} - ${row?.code || ''}` : `${t('pkg')} - ${row?.code || ''}` || ''
          }
        />
      ),
      selector: (row) => (row?.type === 'Service' ? `${t('ser')} - ${row?.code}` : `${t('pkg')} - ${row?.code}` || ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? row?.price?.toFixed(2) : row?.gross_amount?.toFixed(2) || 0),
      // cell: (row, index) => {
      //   return viewOnly ? (
      //     row?.price
      //   ) : (
      //     <TableInputWrapper isStyle={row?.type !== 'Service'}>
      //       <MuiTextField
      //         inputValue={Number(getFixedAmount(row?.price)).toString()}
      //         type="number"
      //         disabled={row?.type !== 'Service'}
      //         changehandler={(newValue) => handlePrice(newValue, index)}
      //       />
      //     </TableInputWrapper>
      //   );
      // },
      // conditionalCellStyles: [
      //   {
      //     when: (row) => row?.price && !viewOnly,
      //     style: {
      //       padding: '0',
      //     },
      //   },
      // ],
    },
    {
      name: t('qty'),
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
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => row?.gross_amount?.toFixed(2) || 0,
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) =>
        viewOnly || row?.service_type === 'Laboratory' ? (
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
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly && row?.service_type !== 'Laboratory',
          style: {
            padding: '0',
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
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage;
        return row?.type === 'Service' ? tax : '-';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat?.toFixed(2) || 0,
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_exemption?.toFixed(2) || 0,
    },
    {
      name: t('net_amt'),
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

  const ExpandedComponent = useCallback(
    ({ data }) =>
      data?.service_type === 'Laboratory' ? (
        <InnerInvestigations selectedItem={data} />
      ) : (
        <InnerPackageServices selectedItem={data} />
      ),
    []
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, setSelectedRows]
  );

  const isStatus = (row) => {
    if (viewOnly) {
      if (row.type === 'Package') {
        var pkgArr = [];
        row?.services.map((item) => {
          if (item?.bulk_status === 'Pending') {
            pkgArr.push(item.id);
          }
        });
        if (pkgArr?.length > 0) return false;
        else return true;
      } else {
        if (row?.bulk_status === 'Pending') {
          return false;
        } else {
          return true;
        }
      }
    } else {
      return true;
    }
  };
  const isSelectedRows = React.useCallback((row) => isStatus(row), [tableData]);

  const contextActions = React.useMemo(() => {
    const handleClearRows = () => {
      setToggleClearRows(!toggledClearRows);
    };

    const handleMoveItemToBulk = () => {
      setToggleClearRows(!toggledClearRows);
      let arr = [];
      let sArr = [];
      selectedRows.length > 0 &&
        selectedRows.map((v) => {
          if (v.type === 'Package') {
            v.services.map((item) => {
              if (isMoveWithInv && Number(item?.inv_quantity || 0) === 0) {
                sArr.push(v);
              }
              arr.push(item.id);
            });
          } else {
            if (isMoveWithInv && Number(v?.inv_quantity || 0) === 0) {
              sArr.push(v);
            }
            arr.push(v.id);
          }
        });
      if (sArr?.length > 0) return toast.warn('Without invoice move to bulk restricted.');
      if (isMoveWithPayment && cashPkgDetails?.recPaid === 0)
        return toast.warn('Without Payment move to bulk restricted.');

      dispatch(
        SoItemMoveBulk({
          service_order_id: id,
          items: arr,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            handleClearRows();
            handleSOView(id);
            navigate(`/billing/view-service-order/${id}`, {
              state: {
                isView: true,
              },
            });
          }
        });
    };

    return (
      <>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <MuiSubmitBtn
            type="button"
            text={
              <HtmlTooltip
                title={
                  <Typography variant="caption" color="inherit">
                    {t('move_selected_services_to_my_package_or_bulk')}
                  </Typography>
                }
              >
                {t('move_items')} ({selectedRows.length || 0})
              </HtmlTooltip>
            }
            variant="outlined"
            onClick={() => handleMoveItemToBulk()}
          />
        </Box>
      </>
    );
  }, [tableData, selectedRows]);

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=" "
          columns={visibleColumns}
          data={tableData || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          contextActions={contextActions}
          expandableRows
          expandableRowDisabled={(row) => (row?.services?.length || row?.investigations?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
          onSelectedRowsChange={handleRowSelected}
          selectableRowDisabled={isSelectedRows}
          clearSelectedRows={toggledClearRows}
          selectableRows={viewOnly && isChecked}
          // selectableRows={soPatient?.is_multiple ? false : viewOnly && isChecked}
          // selectableRowsVisibleOnly={false}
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

export default ServiceOrderAssignedItemTable;

// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   omit: false,
//   selector: (row) => row?.discount_amount || 0,
//   cell: (row, index) =>
//     viewOnly ? (
//       row?.discount_amount
//     ) : (
//       <TableInputWrapper isStyle={IsDisableDiscAmt || row?.type === 'Package'}>
//         <MuiTextField
//           inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
//           type="number"
//           disabled={IsDisableDiscAmt || row?.type === 'Package'}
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

// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   cell: (row, index) =>
//     viewOnly ? (
//       row?.discount_amount
//     ) : (
//       <TableInputWrapper isStyle={IsDisableDiscAmt}>
//         <MuiTextField
//           inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
//           type="number"
//           disabled={IsDisableDiscAmt}
//           changehandler={(newValue) => handleInnerDiscountAmt(newValue, row, index)}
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
