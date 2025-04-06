import { MoreVert, Settings } from '@mui/icons-material';
import { Box, Grid, IconButton } from '@mui/material';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { useSelector } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from './../../../billing-new/invoices/invoice-table/CustomTablePagination';
import AddUpdateModel from './AddUpdateModel';
import ReferralListTableAction from './ReferralListTableAction';
import { useDispatch } from 'react-redux';
import { handleAddUpdateReferral, handleEditData } from './config/ReferralSettingSlice';

const ReferralsListTable = ({ fetchList, referralSettingsList }) => {

    const dispatch = useDispatch();

    const [omittedColumns, setOmittedColumns] = useState([]);
    const [open, setOpen] = useState(false);
    const [show, setShow] = useState(false);
    const [id, setId] = useState(null)



    const handleReferralUpdate = (row) => {
        dispatch(handleAddUpdateReferral(true))
        dispatch(handleEditData({
            newValue: row
        }))
    }

    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row) => <Box className="styledLink" onClick={() => handleReferralUpdate(row)} >
                {`REF-${row?.code}`}
            </Box>
        },
        {
            name: "Name",
            sortable: false,
            omit: false,
            selector: (row) => row?.name || "-"
        },
        {
            name: "Other Name",
            sortable: false,
            omit: false,
            selector: (row) => row?.other_name || "-"
        },
        {
            name: "Type",
            sortable: false,
            omit: false,
            selector: (row) => row?.type || "-"
        },
        {
            name: "Start Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.start_date ? moment(row?.start_date).format("DD-MM-YYYY") : "-"
        },
        {
            name: "End Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.end_date ? moment(row?.end_date).format("DD-MM-YYYY") : "-"
        },
        // {
        //     name: "City",
        //     sortable: false,
        //     omit: false,
        //     selector: (row) => row?.city || ""
        // },
        {
            name: "Compression",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.commission || 0} ${row?.commission_type || "%"}` || ""
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            selector: (row) => row?.status || "-"
        },
        {
            name: (
                <IconButton onClick={() => {
                    setOpen(!open);
                }}>
                    <Settings />
                </IconButton>
            ),
            button: true,
            allowOverflow: true,
            selector: row => <ReferralListTableAction row={row} fetchList={fetchList} />

        }
    ]
    const visibleColumns = tableColumns.filter(column => !omittedColumns?.includes(column?.name));

    const handleCheckboxChange = columnName => {
        setOmittedColumns(prevColumns =>
            prevColumns.includes(columnName)
                ? prevColumns.filter(col => col !== columnName)
                : [...prevColumns, columnName]
        );
    };

    return (
        <>
            <Grid mt={2}>
                <DataTable
                    columns={visibleColumns}
                    data={referralSettingsList}
                    pagination
                    paginationPerPage={10}
                    paginationRowsPerPageOptions={[10, 25, 50, 100]}
                    paginationComponent={CustomTablePagination}
                    customStyles={customStyles}
                    highlightOnHover
                    pointerOnHover
                    responsive
                />

                <DataTableSettingModal
                    open={open}
                    close={() => setOpen(false)}
                    tableColums={tableColumns}
                    omittedColumns={omittedColumns}
                    preDisabled={['No.', "Name", "Type", "Status"]}
                    handleCheckboxChange={handleCheckboxChange}
                />
            </Grid>
            {show && <AddUpdateModel open={show} setOpen={setShow} updateData={true} id={id} fetchList={fetchList} />}
        </>
    );
};

export default ReferralsListTable;