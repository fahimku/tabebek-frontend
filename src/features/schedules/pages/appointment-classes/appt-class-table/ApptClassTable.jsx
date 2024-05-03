import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { getDateFormate } from 'src/constants/helper';
import ApptClassTableAction from './ApptClassTableAction';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { handleCleanData } from '../config/ApptClassSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';

const ApptClassTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  isShowFilter,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleEdit = (row) => {
    // dispatch(handleCleanData());
    navigate(`update/${row?.id}`);
  };

  const ClassStatusComp = ({ row }) => {
    var statusValue = '';
    var color = '';
    var bgColor = '';
    const today = moment();

    const startTime = moment(row?.start_date + ' ' + row?.start_time);
    const endTime = moment(row?.end_date + ' ' + row?.end_time);

    const isPending = startTime.isAfter(today);
    const isClosed = endTime.isBefore(today);
    const isBetween = today.isBetween(startTime, endTime);

    if (isPending) {
      statusValue = 'Open';
      color = 'rgb(99, 115, 129)';
      bgColor = 'rgba(145, 158, 171, 0.16)';
    } else if (isClosed) {
      statusValue = 'Closed';
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else if (isBetween) {
      statusValue = 'In-progress';
      color = 'rgb(183, 110, 0)';
      bgColor = 'rgba(255, 171, 0, 0.16)';
    } else {
      statusValue = '';
      color = 'rgb(99, 115, 129)';
      bgColor = 'rgba(145, 158, 171, 0.16)';
    }

    return <MuiChip color={color} bgColor={bgColor} label={statusValue} />;
  };

  const handleSessCount = (row) => {
    var qty1 = row?.consumed_session_count;
    var qty2 = row?.session_count;
    var usedQty = qty1 > qty2 ? 0 : qty2 - qty1;

    return `${usedQty} / ${qty2}`;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: '0',
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {`CLS - ${row?.code}` || '-'}
          </Box>
        );
      },
      selector: (row) => `CLS - ${row?.code}` || '-',
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {`${row?.name || ''} ${row?.other_name || ''}` || '-'}
          </Box>
        );
      },
      selector: (row) => `${row?.name || ''} ${row?.other_name || ''}` || '-',
    },
    {
      name: 'Patient Count',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_count || '-',
    },
    {
      name: 'Session Count',
      sortable: false,
      omit: false,
      selector: (row) => handleSessCount(row) || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.staff_information?.name} />,
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => {
        var date1 = row?.start_date ? getDateFormate(new Date(row?.start_date)) : '';
        var date2 = row?.end_date ? getDateFormate(new Date(row?.end_date)) : '';
        return <CustomTableCell value={`${date1 || ''} - ${date2 || ''}`} />;
      },
      selector: (row) => {
        var date1 = row?.start_date ? getDateFormate(new Date(row?.start_date)) : '';
        var date2 = row?.end_date ? getDateFormate(new Date(row?.end_date)) : '';
        return `${date1 || ''} - ${date2 || ''}` || '-';
      },
    },
    {
      name: 'Time',
      sortable: false,
      omit: false,
      selector: (row) => `${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}` || '-',
      cell: (row) => (
        <CustomTableCell value={`${fTimeString(row?.start_time) || ''} - ${fTimeString(row?.end_time) || ''}`} />
      ),
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => <ClassStatusComp row={row} />,
    },
    {
      name: 'Action',
      cell: (row) => <ApptClassTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default ApptClassTable;
