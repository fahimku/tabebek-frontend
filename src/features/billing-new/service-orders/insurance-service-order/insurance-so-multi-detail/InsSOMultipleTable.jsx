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
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleInsSOItemsWithDocs } from '../config/ServiceOrderInsuranceSlice';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import { SoItemMoveBulk } from '../../cash-service-order/config/CashServiceOrderApi';

const InnerPackageServices = ({ selectedItem, mainIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { insDocsWithItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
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
      var fIndex = insDocsWithItems?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INNER_DISC',
          value: newValue,
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  };

  const handleInnerDiscountAmt = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity, row?.price);
    var totalDiscAmt = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${totalDiscAmt}%.`;
    if (itemMaxDiscAmt < totalDiscAmt) {
      totalDiscAmt = itemMaxDiscAmt;
      msgStr = `Maximum discount Amount limit on this Item is ${totalDiscAmt}.`;
    }

    if (parseFloat(newValue) > totalDiscAmt) toast.warn(msgStr);
    else {
      var fIndex = insDocsWithItems?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INNER_DISC_AMOUNT',
          value: parseFloat(newValue),
          index: mainIndex,
          pkgIndex: fIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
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
    var fIndex = insDocsWithItems?.[mainIndex]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INNER_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        pkgIndex: fIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INS_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.bill_type === 'Insurance'
              ? row?.other_code || row?.nphies_code || `SER - ${row?.code || ''}`
              : `SER - ${row?.code || ''}`
          }
        />
      ),
      selector: (row) =>
        row?.bill_type === 'Insurance'
          ? row?.other_code || row?.nphies_code || `SER - ${row?.code || ''}`
          : `SER - ${row?.code || ''}`,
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
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc = !service_order_discount?.add || viewOnly || row?.approval_status === 'Completed';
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
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
          },
        },
      ],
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

const DiagonsisDropdown = ({ row, index, itemIndex }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { provisionalDiagnosisArr } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const handleSelected = (value) => {
    var newArr = value?.map((i) => provisionalDiagnosisArr?.find((j) => j?.code_description === i));
    dispatch(handleInsSOItemsWithDocs({ index, itemIndex, value: newArr, check: 'provisionalDiagnosis' }));
    dispatch(handleServiceOrderStatus(true));
  };
  return (
    <MultiSelectDropDown
      label={''}
      disabled={!provisionalDiagnosisArr?.length || viewOnly || row?.approval_status === 'Completed'}
      options={
        provisionalDiagnosisArr && provisionalDiagnosisArr?.length > 0
          ? provisionalDiagnosisArr?.map((i) => i?.code_description || '')
          : []
      }
      selected={row?.diagnosis?.map((i) => i?.code_description || '') || []}
      setSelected={(value) => handleSelected(value)}
    />
  );
};

const InsSOMultipleTable = ({ tableData, mainIndex, handleInsSOView }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { insSOObj, insPkgDetails } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  const isMoveWithInv = logedInBUObj?.setting?.allow_bulk_wihtout_invoice;
  const isMoveWithPayment = logedInBUObj?.setting?.allow_bulk_without_payment;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [toggledClearRows, setToggleClearRows] = useState(false);
  const [selectedRows, setSelectedRows] = useState(false);

  const isChecked =
    insSOObj?.status === 'To Bill' ||
    insSOObj?.status === 'To Deliver' ||
    insSOObj?.status === 'To Deliver and Bill' ||
    insSOObj?.status === 'Completed';

  useEffect(() => {
    setToggleClearRows(!toggledClearRows);
  }, [viewOnly && isChecked]);

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      if (actionId?.row?.approval_status === 'Completed') return toast.warn('This Service have linked approval.');
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOItemsWithDocs({
          check: 'DELETE',
          index: mainIndex,
          itemIndex: actionId?.index,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  }, [isConfirm]);

  const handlePrice = (newValue, index) => {
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'PRICE_QTY',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INS_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const handleQty = (newValue, index) => {
    if (newValue <= 0) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'MAIN_QTY',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INS_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const handleDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemDiscount = 0;
    if (row?.discount_type === '%') {
      itemDiscount = row?.max_discount;
    } else {
      itemDiscount = getDiscountAmount(row?.max_discount, row?.quantity, row?.price);
    }
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    var msgStr = `Maximum discount limit allowed to you is ${totalDisc}%.`;
    if (itemMaxDisc < userMaxDisc) {
      totalDisc = itemMaxDisc;
      msgStr = `Maximum discount limit on this Item is ${totalDisc}%.`;
    }

    if (newValue > itemDiscount) toast.warn(msgStr);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOItemsWithDocs({
          check: 'MAIN_DISC',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  };

  const handleDiscAmount = (newValue, row, index) => {
    var itemDiscount = 0;
    if (newValue < 0) return;
    if (row?.discount_type === '%') {
      itemDiscount = (row?.max_discount * (row?.price * row?.quantity)) / 100;
    } else {
      itemDiscount = getDiscountAmount(row?.max_discount, row?.price, row?.quantity);
    }
    // parseFloat(row?.max_discount_amount) || 0;
    var maxDiscountUser = getDiscountAmount(userMaxDisc, row?.quantity, row?.price);
    var msgStr = `Maximum discount Amount limit allowed to you is ${maxDiscountUser}%.`;

    if (itemDiscount < maxDiscountUser) {
      maxDiscountUser = itemDiscount;
      msgStr = `Maximum discount Amount limit on this Item is ${maxDiscountUser}.`;
    }

    if (newValue > itemDiscount) toast.warn(msgStr);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOItemsWithDocs({
          check: 'MAIN_DISC_AMOUNT',
          value: newValue,
          index: mainIndex,
          itemIndex: index,
        })
      );

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
          type: soPatient?.patient_id?.id_type,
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
      console.log('Something went wrong.');
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOItemsWithDocs({
        check: 'MAIN_DISC_TYPE',
        value: newValue,
        index: mainIndex,
        itemIndex: index,
      })
    );

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'INS_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  const AprlStatus = ({ row }) => {
    var status = '';
    if (row?.approval_status === 'Completed') {
      status = `Approved / ${row?.approval_information?.approval_number || ''}`;
    } else {
      status = `${row?.approval_status || ''}`;
    }
    return status;
  };

  const IsDisableQty = (row) => !service_order_qty?.add || row?.approval_status === 'Completed';

  const tableColums = [
    // {
    //   name: 'Code',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => (
    //     <CustomTableCell
    //       value={
    //         row?.service_type === 'Service' || row?.service_type === 'Consultation'
    //           ? `SER - ${row?.code || ''}`
    //           : `PKG - ${row?.code || ''}` || ''
    //       }
    //     />
    //   ),
    //   selector: (row) => (row?.service_type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    // },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.bill_type === 'Insurance'
              ? row?.other_code || row?.nphies_code || `SER - ${row?.code || ''}`
              : `SER - ${row?.code || ''}`
          }
        />
      ),
      selector: (row) =>
        row?.bill_type === 'Insurance'
          ? row?.other_code || row?.nphies_code || `SER - ${row?.code || ''}`
          : `SER - ${row?.code || ''}`,
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.nphies_code || ''} />,
    //   selector: (row) => row?.nphies_code || '',
    // },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.bill_type || ''} />,
      selector: (row) => row?.bill_type || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.price) : fNumber(row?.gross_amount) || 0),
      //   cell: (row, index) => {
      //     return viewOnly ? (
      //       row?.price
      //     ) : (
      //       <TableInputWrapper isStyle={row?.type !== 'Service'}>
      //         <MuiTextField
      //           inputValue={Number(getFixedAmount(row?.price)).toString()}
      //           type="number"
      //           disabled={row?.type !== 'Service'}
      //           changehandler={(newValue) => handlePrice(newValue, index)}
      //         />
      //       </TableInputWrapper>
      //     );
      //   },
      //   conditionalCellStyles: [
      //     {
      //       when: (row) => (row?.price || !row?.price) && !viewOnly,
      //       style: {
      //         padding: '0',
      //       },
      //     },
      //   ],
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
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
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => {
        var IsDisableDisc =
          !service_order_discount?.add || viewOnly || row?.type === 'Package' || row?.approval_status === 'Completed';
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
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
            minWidth: '12rem',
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
      selector: (row) => fNumber(row?.vat_amount || row?.vat) || 0,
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
      sortable: false,
      omit: false,
      selector: (row) => <AprlStatus row={row} />,
    },
    {
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosis || '',
      cell: (row, index) => <DiagonsisDropdown row={row} index={mainIndex} itemIndex={index} />,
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
          disabled={viewOnly || row?.approval_status === 'Completed'}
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
              arr.push(item?.id);
            });
          } else {
            if (isMoveWithInv && Number(v?.inv_quantity || 0) === 0) {
              sArr.push(v);
            }
            arr.push(v?.id);
          }
        });
      if (sArr?.length > 0) return toast.warn('Without invoice move to bulk restricted.');
      if (isMoveWithPayment && insPkgDetails?.recPaid === 0)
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
            handleInsSOView(id);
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
  console.log(tableData, 'tableData');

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
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default InsSOMultipleTable;
