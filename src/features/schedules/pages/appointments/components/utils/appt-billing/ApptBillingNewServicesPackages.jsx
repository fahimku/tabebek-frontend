import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleBillPackageService, handleConsentApiCall } from '../../../config/AppointmentSlice';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { getNetAmount } from 'src/constants/helper';

const InnerPackageServices = ({ selectedItem }) => {
  const { appointmentData } = useSelector((state) => state.AppointmentSlice);
  console.log(selectedItem);
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity * selectedItem?.quantity || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.quantity * row?.price || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => {
        var sNetAmt = getNetAmount(row?.quantity, row?.price, row.discount_amount);
        return sNetAmt || 0;
      },
    },
    {
      name: 'Approval Status',
      omit: appointmentData?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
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
          data={selectedItem?.services}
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

const ApptBillingNewServicesPackages = () => {
  const dispatch = useDispatch();
  const { appointmentData, singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);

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
    // if (row?.type === 'Service') {
    // } else {
    //   dispatch(
    //     handleBillPackageService({
    //       check: 'pkgQty',
    //       index,
    //       item: row,
    //       value: newValue,
    //       selectedArr: row?.services,
    //     })
    //   );
    // }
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

  const IsDisableQty = (row) => appointmentData?.patient_type === 'Insurance' && row?.approval_status === 'Completed';

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Qty',
      sortable: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <MuiTextField
            inputValue={Math.round(row?.quantity)}
            type="number"
            disabled={IsDisableQty(row)}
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
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.quantity * row?.price,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => {
        var sNetAmt = getNetAmount(row?.quantity, row?.price, row.discount_amount);
        return sNetAmt || 0;
      },
    },
    {
      name: 'Approval Status',
      omit: appointmentData?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton
          onClick={() => {
            setActionId(row);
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
    ({ data }) => <InnerPackageServices selectedItem={data} />,
    [singlePackageServicesList]
  );

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlePackageServicesList}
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

export default ApptBillingNewServicesPackages;
