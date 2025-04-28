import React, { useCallback, useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import { getFixedAmount } from 'src/constants/helper';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleBillPackageService } from '../../config/AddUpdateApptSlice';

const InnerPackageServices = ({ selectedItem, billType }) => {
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => {
        // var code = '';
        // if (billType === 'Insurance') {
        //   code = row?.code;
        // } else if (row?.type === 'Service') {
        // }
        return `SER - ${row?.code}` || '-';
      },
    },
    {
      name: 'Desc.',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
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
      selector: (row) => getFixedAmount(row?.net_amount),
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

const ApptBillingNewServicesPackages = ({ billType }) => {
  const dispatch = useDispatch();
  const { singlePackageServicesList, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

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
      dispatch(
        handleBillPackageService({
          check: 'remove',
          index: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) =>
    (billType === 'Insurance' && row?.approval_status === 'Completed') ||
    row?.service_type === 'Consultation' ||
    viewOnly;

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: 0,
      selector: (row) =>
        row?.bill_type === 'Insurance'
          ? row?.code
          : row?.type === 'Service'
            ? `SER - ${row?.code}`
            : `PKG - ${row?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('Bill Type'),
      sortable: false,
      selector: (row) => row?.bill_type || '',
    },
    {
      name: t('qty'),
      sortable: false,
      cell: (row, index) => {
        return row?.type !== 'Consultation' ? (
          <Box
            sx={{
              ':hover': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                border: '.3px solid #c5c5c5',
                height: '100%',
              },
            }}
          >
            <MuiTextField
              inputValue={Math.round(row?.quantity)}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(newValue, row, index)}
            />
          </Box>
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
        {
          when: (row) => row?.quantity >= 0,
          style: {
            padding: '0',
          },
        },
      ],
      selector: (row) => row?.quantity || '',
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount),
    },
    {
      name: t('approval_status'),
      omit: billType === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.approval_status || '',
    },
    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton
          disabled={viewOnly}
          onClick={() => {
            setActionId(index);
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
    [singlePackageServicesList]
  );

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlePackageServicesList || []}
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
