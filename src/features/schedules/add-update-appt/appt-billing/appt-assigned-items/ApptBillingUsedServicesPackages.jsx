import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import { CancelApptUsedService } from '../../config/AddUpdateApptApi';
import SettingsIcon from '@mui/icons-material/Settings';
import { handleDeleteUsedServiceInAppt } from '../../config/AddUpdateApptSlice';

const handleNetAmt = (row) => {
  var sGrossAmt = getGrossAmount(row?.quantity, row?.price);
  var sDiscAmt = getDiscountAmount(row?.discount, row?.quantity, row?.price);
  var sNetBeforeVat = sGrossAmt - sDiscAmt;
  var sVatAmt = (sNetBeforeVat / 100) * row?.tax;

  var sVatExmpt = row?.vat_exemption > 0 ? sVatAmt : 0;
  var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
  // console.log(sNetAmt, sVatExmpt, sNetBeforeVat, row?.vat_exemption, sVatAmt);

  return getFixedAmount(sNetAmt || 0);
};

const InnerPackageServices = ({ selectedItem }) => {
  const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      selector: (row) => (row?.bill_type === 'Insurance' ? row?.code || '' : `SER - ${row?.code || ''}` || ''),
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.quantity || '',
    },
    {
      name: t('desc'),
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: t('status'),
      omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];
  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={selectedItem?.services}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        dense
      />
    </>
  );
};

const ApptBillingUsedServicesPackages = () => {
  const dispatch = useDispatch();
  const { singlebillApptUsedList, apptModalDetails, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);

  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      const body = {
        appt_service_id: actionId?.appt_service_id,
        appointment_id: singleApptData?.id,
      };
      dispatch(CancelApptUsedService(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleDeleteUsedServiceInAppt(actionId?.index));
            setActionId(null);
            setOpenDelete(false);
          }
          setIsConfirm(false);
        });
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: 0,
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: t('desc'),
      sortable: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || 0,
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => handleNetAmt(row) || 0,
    },
    {
      name: t('status'),
      omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.invoice_status || 0,
    },
    {
      name: (
        <IconButton>
          <SettingsIcon />
        </IconButton>
      ),
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setActionId({
              appt_service_id: row?.appt_service_id,
              index,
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

  const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlebillApptUsedList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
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
    </>
  );
};

export default ApptBillingUsedServicesPackages;
