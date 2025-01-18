import React, { useCallback, useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { IconButton } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { GetProductsRequstQuotation } from '../../request-quotation/config/RequestQuotationApi';
import { AddSingleProductVendorQoutation, GetProductsVendorQuotation } from '../config/VendorQoutationApi';
import { handleAddProductVendorQoutation } from '../config/VendorQoutationSlice';

const AddNewProductTable = ({setIsDraft}) => {

    const dispatch = useDispatch();


    const { productVendorQoutation, productMaterialRequestQoutationVendor } = useSelector(state => state.VendorQoutationSlice)
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "search": "",
        "start_point": page1,
        "limit": rowsPerPage,
    }

    const fetchList = () => {
        dispatch(GetProductsVendorQuotation(body))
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



    const handleAddNewProduct = (row, index) => {
        dispatch(AddSingleProductVendorQoutation(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                dispatch(handleAddProductVendorQoutation({
                    check: "ADD_PRODUCT",
                    newValue: data?.data,
                    index
                }));
                setIsDraft(true);
            }
        })
        
    }


    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (_, index) => `${index + 1 ?? "-"}` || "-",
            width: "6rem"
        },
        {
            name: "Product Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name ?? "-"}` || "-"
        },
        {
            name: "Unit Type",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.unit_type ?? "-"}` || "-"
        },
        {
            name: "Sfda Code",
            sortable: false,
            omit: false,
            selector: row => `${row?.sfda_code ?? "-"}` || "-"
        },
        {
            name: "Actions",
            button: true,
            cell: (row,index) => (
                <IconButton onClick={() => handleAddNewProduct(row, index)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]
    return (

        <DataTable
            title={" "}
            data={productVendorQoutation?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={productVendorQoutation?.total_rows}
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

export default AddNewProductTable