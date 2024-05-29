import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ServiceOrderAccordion from './ServiceOrderAccordion';
import { Link, useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { RouterLink } from 'src/routes/components';

export const handleStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed' || status === 'Approved') {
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

  return (
    <>
      {status ? <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? 'Completed' : status} /> : ''}
    </>
  );
};

const SOTableAction = ({ row }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const isDelete = row?.status === 'Draft' && roleHasPermissionList?.billing_service_order?.delete;

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <>
      {isDelete && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isDelete && <ServiceOrderDeleteReasonModal selectedId={row?.id} setAnchorEl={setAnchorEl} />}
        </DropDown>
      )}
    </>
  );
};

const ServiceOrderTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    // var invStatus =
    //   row?.status === 'To Deliver and Bill' ||
    //   row?.status === 'To Deliver' ||
    //   row?.status === 'To Bill' ||
    //   row?.status === 'Completed' ||
    //   row?.status === 'Closed';
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
        },
      });
    } else if (billing_service_order?.view) {
      navigate(`/view-service-order`, {
        state: {
          isView: true,
          id: row?.id,
          status: row?.status,
        },
      });
    }
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <>
            {/* <RouterLink
              className="styledLink"
              to={{
                pathname: `/view-service-order`,
                state: {
                  isView: true,
                  id: row?.id,
                  status: row?.status,
                },
              }}
              target="_blank" 
              rel="noopener noreferrer"
            >
              Link
            </RouterLink> */}
            <Link
              to={{
                pathname: '/view-service-order',
                state: { key: 'value' }, // Pass your state data here
              }}
              target="_blank" // Open in a new tab
              rel="noopener noreferrer" // Security best practices for opening new tabs
            >
              Go to Destination in a New Tab
            </Link>
            <Box className="styledLink" onClick={() => handleNavigate(row)}>
              {row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
            </Box>
          </>
        );
      },
      // selector: (row) => row?.draft_number || row?.order_number || '-',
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
      grow: 3,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.middle_name || ''
            } ${row?.patient_information?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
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
              {/* <Tooltip title={row?.paid_status || ''}>
                {row?.paid_status === 'Paid' && <AttachMoneyIcon color="success" />}
                {row?.paid_status === 'Unpaid' && <AttachMoneyIcon color="error" />}
                {row?.paid_status === 'Partially Paid' && <AttachMoneyIcon sx={{ color: '#ffa500' }} />}
              </Tooltip> */}
            </Box>
          </>
        );
      },
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      cell: (row) => <SOTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <ServiceOrderAccordion selectedItem={data} />, [tableData]);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Date', 'Appt. ID', 'Patient', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ServiceOrderTable;

{
  /* <Box
className="styledLink"
onClick={() => {
  navigate(`/update-service-order/${row?.id}`);
}}
>
{row?.appt_class_information?.appointment_id}
</Box> */
}
// const ApptIdWithIcon = ({ row }) => {
//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}
//     >
//       {row?.appt_class_information?.appointment_id || ''}
//       {row?.type === 'Class' ? (
//         row?.patient_information?.gender === 'Male' ? (
//           <GroupsIcon
//             sx={{
//               marginLeft: '1rem',
//               fontSize: '1.3rem',
//               color: '#49d364 !important',
//             }}
//           />
//         ) : (
//           <Groups2Icon
//             sx={{
//               marginLeft: '1rem',
//               fontSize: '1.3rem',
//               color: '#f33cc7 !important',
//             }}
//           />
//         )
//       ) : row?.patient_information?.gender === 'Male' ? (
//         <PersonIcon
//           sx={{
//             marginLeft: '1rem',
//             fontSize: '1.3rem',
//             color: '#49d364 !important',
//           }}
//         />
//       ) : (
//         <Person2Icon
//           sx={{
//             marginLeft: '1rem',
//             fontSize: '1.3rem',
//             color: '#f33cc7 !important',
//           }}
//         />
//       )}
//     </Box>
//   );
// };
