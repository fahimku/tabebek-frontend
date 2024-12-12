import { Settings } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { GetTaxApplied } from 'src/features/comapny-profile/config/CompanyProfileApi';
import NewtaxActionTable from './NewtaxActionTable';

const Newtaxtable = () => {
    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);
    const dispatch = useDispatch();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const { taxAppliedList } = useSelector((state) => state.CompanyProfileSlice);
    const body = {
        start_point: page,
        limit: rowsPerPage,
    };

    useEffect(() => {
        dispatch(GetTaxApplied(body));
    }, [page, rowsPerPage]);
    const tableColumns = [
        {
            name: "Tax Description ",
            sortable: false,
            omit: false,
            selector: row => row?.description || ""
        },
        {
            name: "Tax Percentage",
            sortable: false,
            omit: false,
            selector: row => `${row?.precentage}%` || ""
        },
        {
            name: "Account",
            sortable: false,
            omit: false,
            selector: row => row?.account_type || ""
        },
        {
            name: "Exclude Nationality",
            sortable: false,
            omit: false,
            selector: row => row?.exclude_nationality || ""
        },
        {
            name: <>
                <IconButton onClick={() => setOpen(true)}>
                    <Settings />
                </IconButton>
            </>,
            cell: row => <NewtaxActionTable item={row} body={body} />,
            allowOverflow: true,
            button: true,
        }
    ]
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));


    return (
        <>
            <DataTable
                title={" "}
                columns={visibleColumns}
                data={taxAppliedList?.data}
                direction='auto'
                fixedHeaderScrollHeight='75vh'
                responsive
                subHeaderAlign='right'
                subHeaderWrap
                highlightOnHover
                pointerOnHover
                // onSelectedRowsChange={handleRowSelected}
                // selectableRows
                customStyles={customStyles}
            />
            <DataTableSettingModal
                open={open}
                close={() => setOpen(false)}
                tableColums={tableColumns}
                omittedColumns={omittedColumns}
                preDisabled={["Tax Description", "Tax Percentage", "Account", "Exclude Nationality"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default Newtaxtable