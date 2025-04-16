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
import { handleCreditSOSelectedItems } from '../config/CreditServiceOrderSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { SoItemMoveBulk } from '../../cash-service-order/config/CashServiceOrderApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const InnerPackageServices = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { creditSelectedItems } = useSelector((state) => state.CreditServiceOrderSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_discount } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

  const handleInnerDiscount = (newValue, row, index) => {
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    var msgStr = `Maximum discount limit allowed to you is ${totalDisc}%.`;
    if (itemMaxDisc < userMaxDisc) {
      totalDisc = itemMaxDisc;
      msgStr = `Maximum discount limit on this Item is ${totalDisc}%.`;
    }

    if (newValue > totalDisc) toast.warn(msgStr);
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
          type: soPatient?.patient_id?.id_type,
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
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;

    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (parseFloat(newValue) > totalDiscAmt) toast.warn(msgStr);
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
          type: soPatient?.patient_id?.id_type,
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
        type: soPatient?.patient_id?.id_type,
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
      selector: (row) => getFixedAmount(row?.price) || 0,
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross',
      sortable: false,
      selector: (row) => getFixedAmount(row?.gross_amount) || 0,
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
      selector: (row) => getFixedAmount(row?.tax) || 0,
    },
    {
      name: 'VAT Amt.',
      sortable: false,
      selector: (row) => getFixedAmount(row?.vat) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.vat_exemption) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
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

const CreditSOAssignedItemsTable = ({ tableData, handleSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { singleCreditSOObj, creditPkgDetails } = useSelector((state) => state.CreditServiceOrderSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  const isMoveWithInv = logedInBUObj?.setting?.allow_bulk_wihtout_invoice;
  const isMoveWithPayment = logedInBUObj?.setting?.allow_bulk_without_payment;

  const isChecked =
    singleCreditSOObj?.status === 'To Bill' ||
    singleCreditSOObj?.status === 'To Deliver' ||
    singleCreditSOObj?.status === 'To Deliver and Bill' ||
    singleCreditSOObj?.status === 'Completed';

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
    if (itemMaxDiscAmt < userMaxDisc) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (newValue > totalDiscAmt) toast.warn(msgStr);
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
          type: soPatient?.patient_id?.id_type,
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
        type: soPatient?.patient_id?.id_type,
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
          type: soPatient?.patient_id?.id_type,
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
      selector: (row) =>
        row?.type === 'Service' ? getFixedAmount(row?.price) : getFixedAmount(row?.gross_amount) || 0,
      // cell: (row, index) => {
      //   return viewOnly ? (
      //     row?.price
      //   ) : (
      //     <TableInputWrapper isStyle={row?.type !== 'Service'}>
      //       <MuiTextField
      //         inputValue={Number(getFixedAmount(row?.price)).toString()}
      //         type="number"
      //         disabled={row?.type !== 'Service'}
      //         // changehandler={(newValue) => handlePrice(newValue, index)}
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
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), row, index)}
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
      selector: (row) => getFixedAmount(row?.gross_amount) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) =>
        viewOnly ? (
          row?.discount_type === '%' ? (
            `${row?.discount || 0}(%)`
          ) : (
            `${row?.discount_amount || 0}(AMT)`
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
      selector: (row) => getFixedAmount(row?.vat) || getFixedAmount(row?.vat_amount) || 0,
    },
    {
      name: 'Citizen VAT Exempt.',
      sortable: false,
      omit: false,
      selector: (row) => {
        return getFixedAmount(row?.vat_exemption + row?.ins_credit_vat_exempt) || 0;
      },
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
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

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const ExpandedComponent = useCallback(({ data }) => <InnerPackageServices selectedItem={data} />, [viewOnly]);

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
      if (isMoveWithPayment && creditPkgDetails?.recPaid === 0)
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
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
          contextActions={contextActions}
          onSelectedRowsChange={handleRowSelected}
          selectableRowDisabled={isSelectedRows}
          clearSelectedRows={toggledClearRows}
          selectableRows={viewOnly && isChecked}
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
