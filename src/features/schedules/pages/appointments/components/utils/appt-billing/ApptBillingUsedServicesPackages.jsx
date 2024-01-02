import React, { useEffect, useRef, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleBillPackageService, handleConsentApiCall } from '../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';

const InnerPackageServices = ({ selectedItem }) => {
  const { appointmentData } = useSelector((state) => state.AppointmentSlice);
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Status',
      omit: appointmentData?.patient_type === 'Insurance' ? false : true,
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
  const { appointmentData, patientUsedServicesList } = useSelector((state) => state.AppointmentSlice);

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const handleQty = (newValue, row, index) => {
    dispatch(
      handleBillPackageService({
        check: 'qty',
        index,
        item: row,
        value: newValue,
      })
    );
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleConsentApiCall(false));
      dispatch(
        handleBillPackageService({
          check: 'remove',
          item: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: 'Invoice',
      sortable: false,
      selector: (row) =>
        row?.invoice_number
          ? row?.invoice_number
          : row?.performa_number
          ? row?.performa_number
          : row?.draft_number || '-',
    },
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'quantity',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Status',
      omit: appointmentData?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.invoice_status || 0,
    },
  ];

  const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={patientUsedServicesList}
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
    </>
  );
};

export default ApptBillingUsedServicesPackages;
