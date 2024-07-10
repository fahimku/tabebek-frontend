import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Tooltip } from '@mui/material';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import { handleStatus } from '../../service-orders/service-order-table';
import TableAction from './TableAction';

// export const handleStatus = (status) => {
//   var color = '';
//   var bgColor = '';
//   if (status === 'Approved') {
//     color = 'rgb(17, 141, 87)';
//     bgColor = 'rgba(34, 197, 94, 0.16)';
//   } else if (status === 'Completed') {
//     color = 'rgb(17, 141, 87)';
//     bgColor = 'rgba(34, 197, 94, 0.16)';
//   } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
//     color = '#9c4621';
//     bgColor = '#fff5f0';
//   } else if (status === 'Cancelled') {
//     color = 'rgb(183, 29, 24)';
//     bgColor = 'rgba(255, 86, 48, 0.16)';
//   } else if (status === 'Reviewed') {
//     color = 'rgb(243 206 25)';
//     bgColor = 'rgb(255 239 97 / 26%)';
//   } else if (status === 'In-Process') {
//     color = 'rgb(183, 110, 0)';
//     bgColor = 'rgba(255, 171, 0, 0.16)';
//   } else if (status === 'Rejected') {
//     color = 'rgb(183, 29, 24)';
//     bgColor = 'rgba(255, 86, 48, 0.16)';
//   } else if (status === 'Not Required') {
//     color = '';
//     bgColor = '';
//   } else {
//     color = 'rgb(99, 115, 129)';
//     bgColor = 'rgba(145, 158, 171, 0.16)';
//   }

//   return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
// };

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

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    if (row?.status === 'Draft') {
      navigate(`/update-delivery-note/${row?.id}`, {
        state: { isView: false, apptId: row?.appointment_id },
      });
    } else {
      navigate(`/billing/view-delivery-note`, {
        state: {
          type: 'viewApprove',
          isView: true,
          deliverNoteId: row?.id,
        },
      });
    }
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: '0',
      selector: (row) => (
        <Box className="styledLink" onClick={() => handleNavigate(row)}>
          {row?.delivery_number
            ? `DN - ${row?.delivery_number}`
            : `DRFT - ${row?.service_order_information?.draft_number}` || '-'}
        </Box>
      ),
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      grow: '0',
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      grow: '0',
      selector: (row) => row?.quantity || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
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
      name: 'Grand Total',
      sortable: false,
      omit: false,
      grow: '1',
      selector: (row) => row?.grand_total,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      grow: '1',
      selector: (row) => row?.bill_type,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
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
      // cell: (row) => <ServiceOrderTableAction size="small" row={row} fetchList={fetchList} />,
      cell: (row) => <TableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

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
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Date', 'Patient', 'Bill Type']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default DeliveryNoteTable;
