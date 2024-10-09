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
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import { handleInsSOSelectedItems, handleSOInsLogs } from '../config/ServiceOrderInsuranceSlice';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';

const InnerPackageServices = ({ selectedItem, isEdit }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const { insSOObj, insSelectedItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { service_order_discount } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;
  const IsDisableDisc = !service_order_discount?.add;
  const IsDisableDiscAmt = !service_order_discount?.add;

  const handleInnerDiscount = (newValue, row, index) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit on this Item is ${totalDisc}%.`);
    else {
      var findone = insSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOSelectedItems({
          check: 'discInnerPercent',
          value: newValue,
          index,
          pkgIndex: findone,
        })
      );
      if (insSOObj?.bill_services[findone]?.code && id) {
        dispatch(
          handleSOInsLogs({
            check: 'addUpdate',
            id: `discount_${findone}_${index}`,
            newLog: `Changed Package PKG-${insSOObj?.bill_services[findone]?.code}, service SER-${insSOObj?.bill_services[findone]?.services[index]?.code} value of Discount from ${insSOObj?.bill_services[findone]?.services[index]?.discount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleInsSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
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

    if (itemMaxDiscAmt < totalDiscAmt) totalDiscAmt = itemMaxDiscAmt;

    if (parseFloat(newValue) > totalDiscAmt)
      toast.warn(`Maximum discount Amount limit on this Item is ${totalDiscAmt}.`);
    else {
      var findone = insSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOSelectedItems({
          check: 'discInnerAmt',
          value: parseFloat(newValue),
          index,
          pkgIndex: findone,
        })
      );

      if (insSOObj?.bill_services[findone]?.code && id) {
        dispatch(
          handleSOInsLogs({
            check: 'addUpdate',
            id: `discount_${findone}_${index}`,
            newLog: `Changed Package PKG-${insSOObj?.bill_services[findone]?.code}, service SER-${insSOObj?.bill_services[findone]?.services[index]?.code} value of Discount Amount from ${insSOObj?.bill_services[findone]?.services[index]?.discount_amount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleInsSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      handleInnerDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      handleInnerDiscountAmt(newValue, row, index);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleInnerDiscType = (newValue, index) => {
    var findone = insSelectedItems?.findIndex((i) => i?.id === selectedItem?.id);
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOSelectedItems({
        check: 'innerDiscType',
        value: newValue,
        index,
        pkgIndex: findone,
      })
    );
    dispatch(
      handleInsSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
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
      cell: (row) => <CustomTableCell value={row?.english_description} />,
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

const DiagonsisDropdown = ({ row, index }) => {
  const dispatch = useDispatch();
  const { provisionalDiagnosisArr } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const handleSelected = (value) => {
    var newArr = value?.map((i) => provisionalDiagnosisArr?.find((j) => j?.code_description === i));
    dispatch(handleInsSOSelectedItems({ index, value: newArr, check: 'provisionalDiagnosis' }));
  };
  return (
    <MultiSelectDropDown
      label={''}
      disabled={!provisionalDiagnosisArr?.length}
      options={
        provisionalDiagnosisArr && provisionalDiagnosisArr?.length > 0
          ? provisionalDiagnosisArr?.map(({ code_description }) => code_description)
          : []
      }
      selected={row?.diagnosis?.map((i) => i?.code_description || '') || []}
      setSelected={(value) => handleSelected(value)}
    />
  );
};

const InsuranceSOAssignedItemsTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  // console.log({ tableData });

  const handlePrice = (newValue, index) => {
    if (newValue < 0) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOSelectedItems({
        check: 'price',
        value: newValue,
        index,
      })
    );

    if (insSOObj?.bill_services[index]?.code && id) {
      dispatch(
        handleSOInsLogs({
          check: 'addUpdate',
          id: `price_${index}`,
          newLog: `Changed service SER-${insSOObj?.bill_services[index]?.code} value of Price from ${insSOObj?.bill_services[index]?.price} to ${newValue}`,
        })
      );
    }

    dispatch(
      handleInsSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
      })
    );
  };

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOSelectedItems({
        check: 'qty',
        value: newValue,
        index,
      })
    );

    if (insSOObj?.bill_services[index]?.code && id) {
      var srCode = row?.service_type === 'Package' ? 'PKG' : 'SER';
      dispatch(
        handleSOInsLogs({
          check: 'addUpdate',
          id: `qty_${index}`,
          newLog: `Changed ${row?.service_type} ${srCode}-${insSOObj?.bill_services[index]?.code} value of Qty from ${insSOObj?.bill_services[index]?.quantity} to ${newValue}`,
        })
      );
    }

    dispatch(
      handleInsSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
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
        handleInsSOSelectedItems({
          check: 'discPercent',
          value: newValue,
          index,
        })
      );
      if (insSOObj?.bill_services[index]?.code && id) {
        dispatch(
          handleSOInsLogs({
            check: 'addUpdate',
            id: `discount_${index}`,
            newLog: `Changed service SER-${insSOObj?.bill_services[index]?.code} value of Discount from ${insSOObj?.bill_services[index]?.discount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleInsSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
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
    if (itemMaxDiscAmt < userMaxDisc) totalDiscAmt = itemMaxDiscAmt;

    if (newValue > totalDiscAmt) toast.warn(`Maximum discount Amount limit on this Item is ${totalDiscAmt}.`);
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleInsSOSelectedItems({
          check: 'discAmt',
          value: newValue,
          index,
        })
      );

      if (insSOObj?.bill_services[index]?.code && id) {
        dispatch(
          handleSOInsLogs({
            check: 'addUpdate',
            id: `discount_amount_${index}`,
            newLog: `Changed service SER-${insSOObj?.bill_services[index]?.code} value of Discount Amount from ${insSOObj?.bill_services[index]?.discount_amount} to ${newValue}`,
          })
        );
      }

      dispatch(
        handleInsSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        })
      );
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      handleDiscount(newValue, row, index);
    } else if (row?.discount_type === 'AMT') {
      handleDiscAmount(newValue, row, index);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleInsSOSelectedItems({
        check: 'discType',
        value: newValue,
        index,
      })
    );

    dispatch(
      handleInsSOSelectedItems({
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        coInsMax: selectedPatientInsurance?.coinsurance_maximum,
        coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
      })
    );
  };

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      dispatch(handleServiceOrderStatus(true));

      if (insSOObj?.bill_services[actionId?.index]?.code && id) {
        var srCode = actionId?.row?.type === 'Package' ? 'PKG' : 'SER';
        dispatch(
          handleSOInsLogs({
            check: 'addUpdate',
            id: `delete_item_${actionId?.index}`,
            newLog: `${actionId?.row?.type} ${srCode}-${insSOObj?.bill_services[actionId?.index]?.code} deleted`,
          })
        );
      }
      dispatch(
        handleInsSOSelectedItems({
          check: 'remove',
          index: actionId?.index,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);
      dispatch(
        handleInsSOSelectedItems({
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
        })
      );
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => row?.service_type === 'Consultation' || !service_order_qty?.add;
  const IsDisableDisc = !service_order_discount?.add;
  const IsDisableDiscAmt = !service_order_discount?.add;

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
      name: 'Gross',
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
        viewOnly ? (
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
          when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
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
      selector: (row) => fNumber(row?.vat_amount) || 0,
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
      selector: (row) => row?.approval_status || '-',
    },
    {
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosis || '',
      cell: (row, index) => <DiagonsisDropdown row={row} index={index} />,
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
    ({ data }) => <InnerPackageServices selectedItem={data} isEdit={!service_order_discount?.add} />,
    [service_order_discount?.add]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };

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
          dense
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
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

export default InsuranceSOAssignedItemsTable;
