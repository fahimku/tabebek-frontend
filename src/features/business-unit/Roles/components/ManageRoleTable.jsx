import { Settings } from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { useState } from "react";
import DataTable from "react-data-table-component";
import DataTablePagination from "src/components/ui/DataTablePagination";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import ManageRoleActionTable from "./ManageRoleActionTable";
import DataTableSettingModal from "src/components/ui/DataTableSettingModal";

const ManageRoleTable = ({ tableData, loading, body, totalRows }) => {
    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);

    const tabelColumns = [
        {
            name: "Role",
            sortable: false,
            maxWidth: "45%",
            omit: false,
            selector: row => row?.role || ""
        },
        {
            name: "Number Of users",
            sortable: false,
            maxWidth: "45%",
            omit: false,
            selector: row => row?.userCount || 0
        },
        {
            name: (
                <>
                    <IconButton
                        onClick={() => {
                            setOpen(!open);
                        }}
                    >
                        <Settings />
                    </IconButton>
                </>
            ),
            sortable: false,
            maxWidth: "10%",
            omit: false,
            cell: row => <ManageRoleActionTable item={row} body={body} />
        }
    ]
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

    const visibleColumns = tabelColumns.filter((column) => !omittedColumns?.includes(column?.name));
    return (
        <>
            <DataTable
                columns={visibleColumns}
                data={tableData}
                progressPending={loading}
                progressComponent={DataTablePagination}
                pagination
                paginationServer
                direction="auto"
                fixedHeaderScrollHeight="75vh"
                paginationTotalRows={totalRows}
                responsive
                subHeaderAlign="right"
                subHeaderWrap
                fixedHeader
                highlightOnHover
                customStyles={customStyles}
            />
            <DataTableSettingModal
                open={open}
                close={() => setOpen(false)}
                tableColums={tabelColumns}
                omittedColumns={omittedColumns}
                preDisabled={["Role", "Number Of users"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default ManageRoleTable