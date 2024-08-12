import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { dataTableStyle, HtmlTooltip, MenuItemStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ServiceOrderAccordion from './ServiceOrderAccordion';
import { useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import moment from 'moment';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import PrintComponent from 'src/components/ui/PrintComponent';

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
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const isDelete = row?.status === 'Draft' && roleHasPermissionList?.billing_service_order?.delete;

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNavigate = () => {
    dispatch(handleServiceOrderStatus(false));
    if (roleHasPermissionList?.billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (roleHasPermissionList?.billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  return (
    <>
      {/* <IconButton disabled={!isDelete} onClick={(event) => handleOpen(event)}> */}
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      {anchorEl && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isDelete && <ServiceOrderDeleteReasonModal selectedId={row?.id} setAnchorEl={setAnchorEl} />}
          <MenuItem>
            {' '}
            <ListItemIcon>
              <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
            </ListItemIcon>
            <ListItemText>Print</ListItemText>
            {/* {invoiceData && (
              <PrintComponent
                text={'Visit summary'}
                onPrintOpen={() => {
                  setOpenPrint(false);
                  setPrintableObj(null);
                }}
                child={<></>
                  // <ServiceOrderDraftPrint
                  //   printObj={printableObj}
                  //   footerTotalObj={footerTotalObj}
                  //   printedName={userData?.name}
                  // />
                }
              />
            )} */}
          </MenuItem>
          <MenuItem onClick={() => handleNavigate()}>
            <ListItemIcon>
              <RemoveRedEyeIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View</ListItemText>
          </MenuItem>
          {!isDelete && (
            <MenuItem>
              <ListItemIcon>
                <SendIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>WhatsApp</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}
    </>
  );
};

const ServiceOrderTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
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
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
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
      cell: (row) => {
        const iValue = (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                Go to file
              </Typography>
            }
          >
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
          </HtmlTooltip>
        );
        return <CustomTableCell value={iValue} />;
      },
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `} />,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      cell: (row) => row?.bill_type,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Order Type',
      sortable: false,
      omit: false,
      cell: (row) => (row?.so_section ? row?.so_section : 'Single'),
      selector: (row) => (row?.so_section ? row?.so_section : 'Single'),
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
        title=""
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
