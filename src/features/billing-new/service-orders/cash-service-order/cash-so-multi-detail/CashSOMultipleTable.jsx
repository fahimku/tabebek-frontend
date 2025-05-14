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
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleCashMultiStaffServices } from '../config/CashServiceOrderSlice';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { SoItemMoveBulk } from '../config/CashServiceOrderApi';
import MuiSelect from 'src/components/form/MuiSelect';
import { getItemCode } from 'src/utils/formateStrings';

const InnerPackageServices = ({ selectedItem, mainIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { cashMultiStaffList } = useSelector((state) => state.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
  const { service_order_discount } = roleHasPermissionList;

  const handleInnerDiscount = (newValue, row, index) => {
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
      var fIndex = cashMultiStaffList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCashMultiStaffServices({
          check: 'INNER_DISC',
          value: newValue,
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleCashMultiStaffServices({
          check: 'CASH_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  };

  const handleInnerDiscountAmt = (newValue, row, index) => {
    if (newValue < 0) return;
    // var itemMaxDiscAmt = parseFloat(row?.max_discount_amount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(row?.max_discount, row?.quantity, row?.price);
    // parseFloat(row?.max_discount_amount) || 0;
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;

    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (parseFloat(newValue) > totalDiscAmt) toast.warn(msgStr);
    else {
      var fIndex = cashMultiStaffList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCashMultiStaffServices({
          check: 'INNER_DISC_AMOUNT',
          value: parseFloat(newValue),
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleCashMultiStaffServices({
          check: 'CASH_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          type: soPatient?.patient_id?.id_type,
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
    var fIndex = cashMultiStaffList?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'INNER_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        pkgIndex: fIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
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
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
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
      name: 'Discount',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc = !service_order_discount?.add || viewOnly;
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
        );
      },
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
      selector: (row) =>
        soPatient?.patient_id?.id_type === 'ID' ? fNumber(row?.vat) : fNumber(row?.vat_exemption) || 0,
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

const CashSOMultipleTable = ({ tableData, mainIndex, handleSOView }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { singleServiceOrderObj } = useSelector((state) => state.CashServiceOrderSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

  const IsDisableQty = (row) => row?.service_type === 'Consultation' || !service_order_qty?.add;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [toggledClearRows, setToggleClearRows] = useState(false);
  const [selectedRows, setSelectedRows] = useState(false);

  const isChecked =
    singleServiceOrderObj?.status === 'To Bill' ||
    singleServiceOrderObj?.status === 'To Deliver' ||
    singleServiceOrderObj?.status === 'To Deliver and Bill' ||
    singleServiceOrderObj?.status === 'Completed';

  useEffect(() => {
    setToggleClearRows(!toggledClearRows);
  }, [viewOnly && isChecked]);

  const handlePrice = (newValue, index) => {
    console.log({ newValue });
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'MAIN_PRICE',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const handleQty = (newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'MAIN_QTY',
        value: newValue,
        index: mainIndex,

        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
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
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCashMultiStaffServices({
          check: 'MAIN_DISC',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleCashMultiStaffServices({
          check: 'CASH_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          type: soPatient?.patient_id?.id_type,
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
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;
    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (newValue > totalDiscAmt) toast.warn(msgStr);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCashMultiStaffServices({
          check: 'MAIN_DISC_AMOUNT',
          value: newValue,
          index: mainIndex,

          itemIndex: index,
        })
      );

      dispatch(
        handleCashMultiStaffServices({
          check: 'CASH_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  };

  // useEffect(() => {
  //   if (isConfirm && service_order_add_item?.delete) {
  //     dispatch(handleServiceOrderStatus(true));
  //     dispatch(
  //       handleCashMultiStaffServices({
  //         check: 'DELETE',
  //         index: mainIndex,
  //         itemIndex: actionId?.index,
  //       })
  //     );
  //     setIsConfirm(false);
  //     setOpenDelete(false);
  //     setActionId(null);

  //     dispatch(
  //       handleCashMultiStaffServices({
  //         check: 'CASH_MULTI_CALC',
  //         c_id: soPatient?.patient_id?.country_id,
  //         type: soPatient?.patient_id?.id_type,
  //       })
  //     );
  //   }
  // }, [isConfirm]);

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
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'MAIN_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const handleUnitType = (newValue, index, row) => {
    var findOne = row?.unit_types?.find((j) => j?.unit_type === newValue);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'MAIN_UNIT_TYPE',
        value: findOne,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const handleDeleteRow = (row, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleCashMultiStaffServices({
        check: 'DELETE',
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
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
      // cell: (row) => <CustomTableCell value={row?.english_description || row?.product_name || ''} />,
      selector: (row) => row?.english_description || row?.product_name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      minWidth: '12rem',
      selector: (row) => (row?.type === 'Package' ? fNumber(row?.gross_amount) : fNumber(row?.price) || 0),
      cell: (row, index) => {
        var IsDisableUT = viewOnly || row?.type !== 'Product';
        if (row?.type === 'Product') console.log({ row });
        return (
          <TableInputWrapper isStyle={IsDisableUT}>
            <MuiTextField
              inputValue={Number(getFixedAmount(row?.price)).toString()}
              type="number"
              disabled={row?.type === 'Package'}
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
          <TableInputWrapper isStyle={IsDisableQty(row)}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), index)}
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
        var IsDisableDisc = !service_order_discount?.add || viewOnly || row?.type === 'Package';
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
            {row?.type !== 'Package' && (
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
            )}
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
        return row?.type === 'Service' ? tax : 0;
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
        return fNumber(soPatient?.patient_id?.id_type === 'ID' ? row?.vat : 0) || 0;
      },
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

  const contextActions = React.useMemo(() => {
    const handleClearRows = () => {
      setToggleClearRows(!toggledClearRows);
    };

    const handleMoveItemToBulk = () => {
      setToggleClearRows(!toggledClearRows);
      let arr = [];
      selectedRows.length > 0 &&
        selectedRows.map((v) => {
          if (v.type === 'Package') {
            v.services.map((item) => {
              arr.push(item.id);
            });
          } else {
            arr.push(v.id);
          }
        });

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
                    Move selected services to my package or Bulk.
                  </Typography>
                }
              >
                Move Items ({selectedRows.length || 0})
              </HtmlTooltip>
            }
            variant="outlined"
            onClick={() => handleMoveItemToBulk()}
          />
        </Box>
      </>
    );
  }, [tableData, selectedRows]);

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, setSelectedRows]
  );

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const ExpandedComponent = useCallback(
    ({ data }) => <InnerPackageServices selectedItem={data} mainIndex={mainIndex} />,
    [mainIndex]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };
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
          expandableRowDisabled={(row) => (row?.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
          onSelectedRowsChange={handleRowSelected}
          selectableRowDisabled={isSelectedRows}
          clearSelectedRows={toggledClearRows}
          selectableRows={viewOnly && isChecked}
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
      {/* <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal> */}
    </>
  );
};

export default CashSOMultipleTable;
