import React, { useCallback, useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { IconButton } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import {  AddSingleVendorQoutationPurchaseOrder, GetVendorQoutationPurchaseOrder, AddVendorQoutationItemPurchaseOrder } from '../config/PurchaseOrderApi';
import moment from 'moment';
import { handleAddItemsPurchaseOrder } from '../config/PurchaseOrderSlice';

const AddVendorQoutationPurchaseOrder = ({ setIsDraft }) => {

    const dispatch = useDispatch();


    const { vendorQoutationPurchaseOrder } = useSelector(state => state.PurchaseOrderSlice)
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "start_point": page1,
        "limit": rowsPerPage,
        "valid_till": "",
        "start_date": "",
        "end_date": "",
        "vendor_id": "",
        "business_unit_id": "",
        "code": ""
    }

    const fetchList = () => {
        dispatch(GetVendorQoutationPurchaseOrder(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setLoading(false);
                }
            })
    }

    useEffect(() => {
        setLoading(true);
        fetchList();
    }, [page1, rowsPerPage])



    const handlePageChange = useCallback((page) => {
        body.start_point = page - 1;
        fetchList();
    }, []);

    const handlePerRowsChange = useCallback((newPerPage, page) => {
        page = 0;
        body.start_point = 0;
        body.limit = newPerPage;
        setRowsPerPage(newPerPage);
        fetchList();
    }, []);



    const handleAddNewVendorQoutation = (row, index) => {
        // dispatch(AddSingleVendorQoutationPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
        dispatch(AddVendorQoutationItemPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                dispatch(handleAddItemsPurchaseOrder({
                    check: "ADD_VENDOR_QOUTATION",
                    newValue: data?.data,
                    index
                }))
                setIsDraft(true);
            }
        })

    }


    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row) => `QUO-${row?.code}` || "-",
            width: "6rem"
        },
        {
            name: "Date",
            sortable: false,
            omit: false,
            selector: (row) => moment(row?.create_date).format("DD-MM-YYYY") || "-"
        },
        {
            name: "Valid Till",
            sortable: false,
            omit: false,
            selector: (row) => moment(row?.valid_till).format("DD-MM-YYYY") || "-"
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            selector: row => row?.status || "-"
        },
        {
            name: "Actions",
            button: true,
            cell: (row, index) => (
                <IconButton onClick={() => handleAddNewVendorQoutation(row, index)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]
    return (

        <DataTable
            title={" "}
            data={vendorQoutationPurchaseOrder?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={vendorQoutationPurchaseOrder?.total_rows}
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

    )
}

export default AddVendorQoutationPurchaseOrder