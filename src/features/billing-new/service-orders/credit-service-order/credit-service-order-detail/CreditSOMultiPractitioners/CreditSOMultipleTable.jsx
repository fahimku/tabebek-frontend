import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { handleServiceOrderStatus } from '../../../config/ServiceOrderSlice';
// import { handleSOCreditMultiDocSelectedItems } from '../../config/ServiceOrderSlice';
import { useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
// import { handleSOCreditMultiDocSelectedItems } from '../config/CreditServiceOrderSlice';
import { handleSOCreditMultiDocSelectedItems } from '../../config/CreditServiceOrderSlice';

const InnerPackageServices = ({ selectedItem, isEdit, docId }) => {
  const dispatch = useDispatch();
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);

  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { multiPractitionerList } = useSelector((state) => state.CreditServiceOrderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;

  const handleInnerDiscount = (newValue, row, index) => {
    console.log('newValue, row, index', newValue, row, index)
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;
    var totalDisc = userMaxDisc;
    if (itemMaxDisc < userMaxDisc) totalDisc = itemMaxDisc;

    if (newValue > totalDisc) toast.warn(`Maximum discount limit on this Item is ${totalDisc}%.`);
    else {
      var findone = multiPractitionerList?.[docId]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      
      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'discInnerPercent',
          newValue: newValue,
          index,
          // pkgIndex: findone,
          itemId: selectedItem?.id,
        })
      );

      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
          itemId: selectedItem?.id,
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
      var findone = multiPractitionerList?.[docId]?.srAndPkgList.findIndex((i) => i?.id === selectedItem?.id);
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'discInnerAmt',
          value: parseFloat(newValue),
          index,
          itemId: selectedItem?.id,
          pkgIndex: findone,
        })
      );

      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          isDamt: true,
          itemId: selectedItem?.id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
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
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: isEdit ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            // inputValue={row?.discount}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: isEdit ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={isEdit}
            changehandler={(newValue) => handleInnerDiscountAmt(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => fNumber(row?.discount_amount) || 0,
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

const CreditSOMultipleTable = ({ viewOnly, docId }) => {
  console.log('docId', docId);
  const dispatch = useDispatch();
  const { id } = useParams();

  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { service_order_qty, service_order_discount, service_order_add_item } = roleHasPermissionList;
  const userMaxDisc = parseFloat(userData?.maximum_discount_percentage) || 0;
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { multiPractitionerSrAndPkgList } = useSelector((state) => state.CreditServiceOrderSlice);

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (row, newValue, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handleSOCreditMultiDocSelectedItems({
        docId,
        check: 'qty',
        value: newValue,
        itemId: row.id,
        index,
      })
    );

    dispatch(
      handleSOCreditMultiDocSelectedItems({
        docId,
        check: 'calc',
        c_id: soPatient?.patient_id?.country_id,
        itemId: row?.id,
        coInsMax: selectedPatientCredit?.maximum_payable,
        coInsPatientShare: selectedPatientCredit?.patient_share,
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
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'discPercent',
          value: newValue,
          index,
          itemId: row.id,
        })
      );

      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          itemId: row?.id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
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
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'discAmt',
          value: newValue,
          index,
          itemId: row.id,
        })
      );

      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          isDamt: true,
          itemId: row?.id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
        })
      );
    }
  };

  useEffect(() => {
    if (isConfirm && service_order_add_item?.delete) {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'remove',
          index: actionId?.index,
          itemId: actionId?.row.id,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleSOCreditMultiDocSelectedItems({
          docId,
          check: 'calc',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientCredit?.maximum_payable,
          coInsPatientShare: selectedPatientCredit?.patient_share,
        })
      );
    }
  }, [isConfirm]);

  const IsDisableQty = (row) => row?.service_type === 'Consultation' || viewOnly || !service_order_qty?.add;
  const IsDisableDisc = viewOnly || !service_order_discount?.add;
  const IsDisableDiscAmt = viewOnly || !service_order_discount?.add;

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
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.price) : fNumber(row?.gross_amount) || 0),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      cell: (row, index) => {
        return (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: viewOnly || !service_order_qty?.add ? '' : '.3px solid #c5c5c5',
                width: '100%',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              //   inputValue={Number(getFixedAmount(row?.quantity)).toString()}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(row, newValue, index)}
            />
          </Box>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
          style: {
            backgroundColor: '#e0e0e0',
          },
        },
        {
          when: (row) => row?.quantity,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Gross',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: IsDisableDisc || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            type="number"
            disabled={IsDisableDisc || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0 || row?.discount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box
          sx={{
            ':hover': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: IsDisableDiscAmt || row?.type === 'Package' ? '' : '.3px solid #c5c5c5',
              height: '100%',
            },
          }}
        >
          <MuiTextField
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            type="number"
            disabled={IsDisableDiscAmt || row?.type === 'Package'}
            changehandler={(newValue) => handleDiscAmount(newValue, row, index)}
          />
        </Box>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount_amount >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      // selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'VAT(%)',
      sortable: false,
      omit: false,
      selector: (row) => (row?.type === 'Service' ? fNumber(row?.tax_information.precentage) : '-'),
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

  // const handleRowSelected = (state) => {
  //   // console.log(state.selectedRows);
  //   // setSelectedRows(state.selectedRows);
  // }

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const ExpandedComponent = useCallback(
    ({ data }) => (
      <InnerPackageServices selectedItem={data} isEdit={viewOnly || !service_order_discount?.add} docId={docId} />
    ),
    [viewOnly, service_order_discount?.add, docId]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  // const selectProps = { indeterminate: (isIndeterminate) => isIndeterminate, size: 'small' };

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={multiPractitionerSrAndPkgList.filter((v) => v.staff_id === docId) || []}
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

export default CreditSOMultipleTable;
