import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import TableAction from './TableAction';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { handleReqForQoutStatus } from './AddUpdateRequestQuotation';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';

export const ViewStatus = ({status}) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Pending') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? (
        <MuiChip color={color} bgColor={bgColor} label={status} />
      ) : (
        ''
      )}
    </>
  );
};

const RequestQuotationTable = ({ fetchList, tableData, totalRows, handlePerRowsChange, handlePageChange, loading }) => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
    
    const tableColums = [
        {
            name: 'Code',
            sortable: false,
            selector: (row, index) => (
                <Box className="styledLink" onClick={() => navigate(row?.status !== "Draft" ? `/buying/request-for-quotation-view/${row?.id}` : `/buying/request-for-quotation/${row?.id}`)} >
                    {`${row.status !== 'Draft' ? 'RFQ' : 'DRFT'} - ${row[row.status !== 'Draft' ? 'code' : 'draft_number'] ?? '-'}`}
                </Box>
            ),
        },
        {
            name: 'Request Date',
            sortable: false,
            selector: (row) => row?.request_date ? moment(row?.request_date).format("DD-MM-YYYY") : '-',
        },
        {
            name: 'Required Date',
            sortable: false,
            selector: (row) => row?.required_by ? moment(row?.required_by).format("DD-MM-YYYY") : '-',
        },
        {
            name: 'Status',
            sortable: false,
            selector: (row) => <ViewStatus status={row?.status} />,
            // selector: (row) => handleReqForQoutStatus(row?.status) || '-',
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
            cell: (row, index) => <TableAction fetchList={fetchList} index={index} selectedItem={row} />,
            allowOverflow: true,
            button: true,
        },
    ];
    const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
  return (
      <>
          <DataTable
              title={''}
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
          <DataTableSettingModal
              open={open}
              close={() => setOpen(false)}
              tableColums={tableColums}
              omittedColumns={omittedColumns}
              preDisabled={["Code", "Request Date","Required Date","Status","Draft Number"]}
              handleCheckboxChange={handleCheckboxChange}
          />
      </> 
  )
}

export default RequestQuotationTable