import { IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import TableAction from './TableAction';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
const RequestQuotationTable = ({ fetchList, tableData, totalRows, handlePerRowsChange, handlePageChange, loading }) => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);
    
    const tableColums = [
        {
            name: 'Date',
            sortable: false,
            selector: (row) => row?.name || '-',
        },
        {
            name: 'Purchase Request No.',
            sortable: false,
            selector: (row) => row?.organization_name || '-',
        },
        {
            name: 'Req. No.',
            sortable: false,
            selector: (row) => row?.customer_code || '-',
        },
        {
            name: 'Required Date	',
            sortable: false,
            selector: (row) => row?.primary_email_id || '-',
        },
        {
            name: 'Stock Type',
            sortable: false,
            selector: (row) => row?.balance || '-',
        },
        {
            name: 'status',
            sortable: false,
            selector: (row) => row?.status || '-',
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
          <StyledDataTable
              // title={' '}
              columns={visibleColumns}
              data={tableData}
              pagination
              paginationServer
              paginationTotalRows={totalRows}
              paginationComponent={CustomTablePagination}
              progressPending={loading}
              progressComponent={<LinearIndeterminate />}
              onChangeRowsPerPage={handlePerRowsChange}
              onChangePage={handlePageChange}
              direction="auto"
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
              preDisabled={['Name']}
              handleCheckboxChange={handleCheckboxChange}
          />
      </>
  )
}

export default RequestQuotationTable