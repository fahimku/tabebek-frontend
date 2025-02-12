import React, { useCallback, useEffect, useState } from 'react';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import {
  handleSelectedServicesAndPackages,
  removeSelectedServicesAndPackages,
  updateDeliverdQuantities,
} from 'src/features/clinical/config/ClinicalSlice';
import { ChangeStatusAppointmentDeliveryNote } from 'src/features/clinical/config/ClinicalApi';
import DeleteIcon from '@mui/icons-material/Delete';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const handleServiceNetAmt = (row, nQty, c_id) => {
  if (row?.status !== 'Approved') {
    // var taxCountryId = row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    const taxCountryId =
      row?.vat_exemption && row?.vat_exemption > 0
        ? row?.vat_exemption
        : row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var sGrossAmt = getGrossAmount(nQty, row?.price);
    var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var exmpt = (sNetBeforeVat / 100) * row?.vat_exemption;
    var vAmt = (sNetBeforeVat / 100) * row?.tax_information?.precentage;
    var sVatAmt = exmpt ? row?.vat_exemption : vAmt;
    var sVatExmpt = taxCountryId ? sVatAmt : 0;
    var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
    return getFixedAmount(sNetAmt);
  } else {
    var sGrossAmt = getGrossAmount(nQty, row?.price);
    var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var exmpt = (sNetBeforeVat / 100) * row?.vat_exemption;
    var vatAmt = row?.vat / row?.actual_quantity;
    var sVatAmt = exmpt > 0 ? 0 : vatAmt;
    var sNetAmt = sNetBeforeVat + sVatAmt;
    return getFixedAmount(sNetAmt);
  }
};

const InnerPackageServices = ({ selectedItem, billType }) => {
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity * selectedItem?.quantity || '-',
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => {
        const nQty = row?.quantity * selectedItem?.quantity;
        return handleServiceNetAmt(row, nQty, SingleAptClinicObj?.country_id);
      },
    },
    {
      name: 'Approval Status',
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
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

const InvestigationNewServicesPackages = ({ billType, loading, disabledStatus }) => {
  const dispatch = useDispatch();
  const { selectedServicesAndPackages, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];

  const [actionId, setActionId] = useState('');

  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [displayData, setDisplayData] = useState([]);

  const handleQty = (newValue, row, index) => {
    dispatch(
      handleSelectedServicesAndPackages({
        check: 'qty',
        index,
        item: row,
        value: newValue,
      })
    );
  };

  useEffect(() => {
    const servicesArr = [...selectedServicesAndPackages];
    const newArrSer = [];
    servicesArr?.map((val) => {
      if (val?.type === 'Package') {
        if (val?.status !== 'Approved') {
          val?.services?.map((itm) => {
            const nQty = itm?.quantity * val?.quantity;
            newArrSer.push({
              isService: false,
              deleteRowID: val.id,
              ...itm,
              net_amount: handleServiceNetAmt(itm, nQty, SingleAptClinicObj?.country_id),
              quantity: nQty,
            });
          });
        } else {
          newArrSer.push({
            ...val,
            isService: false,
            deleteRowID: val.id,
          });
        }
      } else {
        newArrSer.push({ deleteRowID: val.id, isService: true, ...val });
      }
    });
    setDisplayData(newArrSer);
  }, [selectedServicesAndPackages]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(removeSelectedServicesAndPackages({ index: actionId }));
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const handleNetAmount = (row) => {
    if (row?.type === 'Service') {
      var nQty = row?.quantity;
      return handleServiceNetAmt(row, nQty, SingleAptClinicObj?.country_id);
    } else {
      var newNetAmt = 0;
      row?.services?.forEach((i) => {
        var nQty = row?.quantity * i?.quantity;
        newNetAmt += handleServiceNetAmt(i, nQty, SingleAptClinicObj?.country_id);
      });
      return getFixedAmount(newNetAmt);
    }
  };
  const IsDisableQty = (row) => billType === 'Insurance' && row?.approval_status === 'Completed';
  const handleDeliveryQty = (qty, row) => {};

  const handleApprovalStatus = (row) => {
    if (row?.status === 'Approved') {
      dispatch(
        ChangeStatusAppointmentDeliveryNote({
          business_unit_id: logedinBusinessunitList[0]?.id,
          reference_id: row?.id,
          appointment_id: aptId,
          patient_id: SingleAptClinicObj?.id,
          reference_section: row?.section,
          quantity: row?.deliverd_quantities,
          status: 'Completed',
          bill_type: SingleAptClinicObj?.patient_type,
          patient_type: SingleAptClinicObj?.patient_type,
          service_order_id: row?.service_order_id,
          grand_total: row?.net_amount,
          bill_services: [
            {
              id: row?.id,
              quantity: row?.deliverd_quantities,
              amount: row?.net_amount,
            },
          ],
        })
      );
    }
  };

  const handleConsumQty = (row) => {
    // if (!row?.credit_note_qty || !row?.delivery_note_quantity) {
    //   return 0;
    // }
    return Number(row?.delivery_note_quantity) - Number(row?.credit_note_qty || 0) || 0;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Order Qty',
      sortable: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <MuiTextField
            inputValue={Math.round(row?.quantity)}
            type="number"
            disabled={disabledStatus ? true : row?.status === 'Approved' ? true : !row.isService || IsDisableQty(row)}
            changehandler={(newValue) => handleQty(newValue, row, index)}
          />
        ) : (
          row?.quantity
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => IsDisableQty(row),
          style: {
            backgroundColor: '#e0e0e0',
          },
        },
      ],
      selector: (row) => row?.quantity || '',
    },
    {
      name: 'Consumed Qty',
      sortable: false,
      selector: (row) => handleConsumQty(row),
    },
    {
      name: 'Delivery Qty',
      sortable: false,
      cell: (row, index) => {
        return row?.status !== 'Approved' ? (
          '-'
        ) : (
          <MuiTextField
            inputValue={row?.deliverd_quantities}
            type="number"
            disabled={disabledStatus ? true : row?.status !== 'Approved'}
            changehandler={(newValue) => {
              if (Number(newValue) <= Number(row?.quantity - row?.delivery_note_quantity)) {
                dispatch(updateDeliverdQuantities({ qty: newValue, row }));
              } else {
                toast.warning('Please add correct delivery quantity.');
              }
            }}
          />
        );
      },
    },
    {
      name: 'Net Amt.',
      sortable: false,
      // selector: (row) => (row?.status === 'Approved' ? row?.net_amount : handleNetAmount(row)),
      selector: (row) => (row?.isService ? handleNetAmount(row) : row?.net_amount),
    },
    {
      name: 'Status',
      // omit: billType === 'Insurance' ? false : true,
      sortable: false,
      width: '130px',
      // selector: (row) => row?.status || 0,
      cell: (row) => (
        <>
          <Box display={'flex'} width={'100%'}>
            <Button
              size="small"
              labelId="dropdown-label"
              variant="contained"
              id="dropdown"
              disabled={
                disabledStatus
                  ? true
                  : row?.status === 'Approved' && Number(row?.deliverd_quantities) !== 0
                    ? false
                    : true
              }
              onClick={() => handleApprovalStatus(row)}
            >
              {row?.status !== 'Approved'
                ? 'Draft'
                : row?.deliverd_quantities > 0
                  ? 'Completed'
                  : Number(row?.quantity) === Number(row?.delivery_note_quantity)
                    ? 'Completed'
                    : 'Pending'}
            </Button>
          </Box>
        </>
      ),
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          disabled={disabledStatus ? true : row?.status === 'Approved'}
          onClick={() => {
            setActionId(row.deleteRowID);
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

  const ExpandedComponent = useCallback(
    ({ data }) => <InnerPackageServices selectedItem={data} billType={billType} />,
    [selectedServicesAndPackages]
  );

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={displayData || []} //selectedServicesAndPackages || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          // expandableRows
          // expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          // expandableRowsComponent={ExpandedComponent}
        />
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default InvestigationNewServicesPackages;
