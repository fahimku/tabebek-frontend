import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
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
    // {
    //   name: 'Price',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.price) || 0,
    // },
    // {
    //   name: 'Qty',
    //   sortable: false,
    //   selector: (row) => row?.quantity || 0,
    // },
    // {
    //   name: 'Gross',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.gross_amount) || 0,
    // },
    // {
    //   name: 'Disc.(%)',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.discount || 0,
    //   cell: (row, index) =>
    //     viewOnly ? (
    //       row?.discount
    //     ) : (
    //       <TableInputWrapper isStyle={IsDisableDisc}>
    //         <MuiTextField
    //           inputValue={Number(getFixedAmount(row?.discount)).toString()}
    //           type="number"
    //           disabled={IsDisableDisc}
    //           changehandler={(newValue) => handleInnerDiscount(newValue, row, index)}
    //         />
    //       </TableInputWrapper>
    //     ),
    //   conditionalCellStyles: [
    //     {
    //       when: (row) => (row?.discount >= 0 || !row?.discount) && !viewOnly,
    //       style: {
    //         padding: '0',
    //       },
    //     },
    //   ],
    // },
    // {
    //   name: 'Disc. Amt.',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.discount_amount) || 0,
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
    // {
    //   name: 'VAT(%)',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.tax) || 0,
    // },
    // {
    //   name: 'VAT Amt.',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.vat) || 0,
    // },
    // {
    //   name: 'Citizen VAT Exempt.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => fNumber(row?.vat_exemption) || 0,
    // },
    // {
    //   name: 'Net Amt.',
    //   sortable: false,
    //   selector: (row) => fNumber(row?.net_amount) || 0,
    // },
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

const InsuranceDiagnosisSerAndPkgs = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { provisionalDiagnosisArr, insSOObj, insSelectedItems } = useSelector(
    (state) => state.ServiceOrderInsuranceSlice
  );
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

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
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      selector: (row) => row?.provisionalDiagnosis || '',
      cell: (row, index) => (
        <MultiSelectDropDown
          label={''}
          disabled={!provisionalDiagnosisArr?.length}
          options={
            provisionalDiagnosisArr && provisionalDiagnosisArr.length > 0
              ? provisionalDiagnosisArr.map(({ code_description }) => code_description)
              : []
          }
          selected={row.provisionalDiagnosis || []}
          setSelected={(value) => {
            dispatch(handleInsSOSelectedItems({ index, value, check: 'provisionalDiagnosis' }));
          }}
        />
      ),
    },

    // {
    //   name: (
    //     <>
    //       <IconButton
    //         onClick={() => {
    //           setOpen(!open);
    //         }}
    //       >
    //         <SettingsIcon />
    //       </IconButton>
    //     </>
    //   ),
    //   cell: (row, index) => (
    //     <IconButton
    //       disabled={viewOnly}
    //       onClick={() => {
    //         setActionId({
    //           index,
    //           row,
    //         });
    //         setOpenDelete(true);
    //       }}
    //     >
    //       <DeleteIcon />
    //     </IconButton>
    //   ),
    //   allowOverflow: true,
    //   button: true,
    // },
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

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={insSelectedItems || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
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
      {/* <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)']}
        handleCheckboxChange={handleCheckboxChange}
      /> */}
    </>
  );
};

export default InsuranceDiagnosisSerAndPkgs;
