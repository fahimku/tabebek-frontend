import { MoreVert, Settings } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';

const ReferralsListTable = () => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false)
    

    const tableColumns = [
        {
            name: "No.",
            sortable: false,
            omit: false,
            selector: (_, index) => `REF-${index + 1}`
        },
        {
            name: "Name",
            sortable: false,
            omit: false,
            selector: (row) => row?.name || ""
        },
        {
            name: "Other Name",
            sortable: false,
            omit: false,
            selector: (row) => row?.other_name || ""
        },
        {
            name: "Type",
            sortable: false,
            omit: false,
            selector: (row) => row?.type || ""
        },
        {
            name: "Active Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.active_date || ""
        },
        {
            name: "Inactive Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.inactive_date || ""
        },
        {
            name: "City",
            sortable: false,
            omit: false,
            selector: (row) => row?.city || ""
        },
        {
            name: "Compression",
            sortable: false,
            omit: false,
            selector: (row) => row?.compression + "%" || ""
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            selector: (row) => row?.status || ""
        },
        {
            name: (
                <IconButton>
                    <Settings />
                </IconButton>
            ),
            button: true,
            allowOverflow: true,
            cell: <IconButton onClick={() => {
                setOpen(!open);
            }}>
                <MoreVert />
            </IconButton>

        }
    ]
    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

  return (
      <>
          <DataTable
              columns={visibleColumns}
              data={[]}
              pagination
              paginationServer
              paginationTotalRows={0}
              paginationComponent={CustomTablePagination}
            //   progressPending={loading}
              progressComponent={<LinearIndeterminate />}
            //   onChangeRowsPerPage={handlePerRowsChange}
            //   onChangePage={handlePageChange}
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
              tableColums={tableColumns}
              omittedColumns={omittedColumns}
              preDisabled={['No.', "Name", "Type", "Status"]}
              handleCheckboxChange={handleCheckboxChange}
          />
      
    </>
  )
}

export default ReferralsListTable