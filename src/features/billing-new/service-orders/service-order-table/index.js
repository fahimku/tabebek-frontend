import React, { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { Box, Chip, Stack, Tooltip } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import ServiceOrderTableAction from './ServiceOrderTableAction';
import ServiceOrderAccordion from './ServiceOrderAccordion';
import { useNavigate } from 'react-router-dom';

const approvalStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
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
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: color,
          backgroundColor: bgColor,
          fontWeight: 600,
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
      }}
    >
      <Chip label={status} />
    </Stack>
  );
};

const ServiceOrderTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const navigate = useNavigate();
  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => (
        <Box
          className="styledLink"
          onClick={() => {
            navigate(`/update-service-order/${row?.id}`);
          }}
        >
          {row?.draft_number || row?.order_number || '-'}
        </Box>
      ),
      // selector: (row) => row?.draft_number || row?.order_number || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.appt_class_information?.appointment_date
          ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
          : '-',
    },
    {
      name: 'Appt. ID',
      sortable: false,
      omit: false,
      // cell: (row) => (
      //   <Box
      //     className="styledLink"
      //     onClick={() => {
      //       navigate(`/update-service-order/${row?.id}`);
      //     }}
      //   >
      //     {row?.appt_class_information?.appointment_id}
      //   </Box>
      // ),
      selector: (row) => row?.appt_class_information?.appointment_id,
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
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => approvalStatus(row?.approval_status) || '',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Action',
      cell: (row) => <ServiceOrderTableAction size="small" row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
      width: '56px',
    },
  ];

  const ExpandedComponent = useCallback(
    ({ data }) => <ServiceOrderAccordion selectedItem={data} fetchList={fetchList} />,
    [tableData]
  );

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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={dataTableStyle}
      />
    </>
  );
};

export default ServiceOrderTable;
