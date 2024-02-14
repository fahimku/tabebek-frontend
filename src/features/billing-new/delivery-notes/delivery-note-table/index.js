import React from 'react';
import DataTable from 'react-data-table-component';
import { Box, Tooltip, Typography } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

export const handleStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
    color = '#9c4621';
    bgColor = '#fff5f0';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Reviewed') {
    color = 'rgb(243 206 25)';
    bgColor = 'rgb(255 239 97 / 26%)';
  } else if (status === 'In-Process') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Rejected') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Not Required') {
    color = '';
    bgColor = '';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
};

const DeliveryNoteTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.draft_number || row?.order_number || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
      // selector: (row) => Changed by bagicha sir
      //   row?.appt_class_information?.appointment_date
      //     ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
      //     : '-',
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      cell: (row) => row?.appt_class_information?.appointment_id || '-',
      // cell: (row) => <ApptIdWithIcon row={row} />,

      // (
      //   <Box
      //     sx={{
      //       display: 'flex',
      //       justifyContent: 'center',
      //       alignItems: 'center',
      //     }}
      //   >
      //     {row?.appt_class_information?.appointment_id}
      //     <IconButton
      //       disableRipple
      //       sx={{
      //         marginLeft: '1rem',
      //         '.MuiSvgIcon-root': {
      //           fontsize: '1.5rem',
      //           color: '#4fb6bb!important',
      //         },
      //       }}
      //     >
      //       {row?.type === 'Class' ? <GroupsIcon /> : <PersonIcon />}
      //     </IconButton>
      //   </Box>
      // ),
      selector: (row) => row?.appt_class_information?.appointment_id,
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${row?.staff_information?.name || ''} `}>
          <span>{`${row?.staff_information?.name || ''} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                '.MuiSvgIcon-root': {
                  // padding: '6px',
                  fontSize: '1.2rem',
                },
              }}
            >
              <Typography>{`${row?.bill_type}`}</Typography>
              <Tooltip title={row?.paid_status || ''}>
                {row?.paid_status === 'Paid' && <AttachMoneyIcon color="success" />}
                {row?.paid_status === 'Unpaid' && <AttachMoneyIcon color="error" />}
                {row?.paid_status === 'Partially Paid' && <AttachMoneyIcon sx={{ color: '#ffa500' }} />}
              </Tooltip>
            </Box>
          </>
        );
      },
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    // {
    //   name: 'Action',
    //   cell: (row) => <ServiceOrderTableAction size="small" row={row} fetchList={fetchList} />,
    //   allowOverflow: true,
    //   button: true,
    //   width: '56px',
    // },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={dataTableStyle}
      />
    </>
  );
};

export default DeliveryNoteTable;
