import React, { useCallback, useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AddProductItemRequestQuotation, GetProductsRequstQuotation } from '../config/RequestQuotationApi';
import { IconButton } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { toast } from 'react-toastify';

const AddNewProductTable = ({ setSelectedItem, setIsDraft, setOpenProductMaterialModal }) => {

    const dispatch = useDispatch();


    const { productsList } = useSelector(state => state.RequestQuotationSlice)

    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "search": "",
        "start_point": page1,
        "limit": rowsPerPage,
    }

    const fetchList = () => {
        dispatch(GetProductsRequstQuotation(body))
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


    const handleAddProductsMaterial = (row) => {
        console.log(row);
        dispatch(AddProductItemRequestQuotation(row?.id)).unwrap()
        .then(({ data }) => {
          if (data?.success) {
            toast.success("Item added successfully")
              setIsDraft(true);
            }
          })
        // setOpenProductMaterialModal(false);
    }



    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row) => `Item - ${row?.product_code}` || "-",
            width: "6rem"
        },
        {
            name: "Item Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name ?? "-"}` || "-"
        },
        {
            name: "Unit Type",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.unit_type_information?.representation ?? "-"}` || "-"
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
            cell: row => (
                <IconButton onClick={() => handleAddProductsMaterial(row)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]
    return (

        <DataTable
            title={" "}
            data={productsList?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={productsList?.total_rows}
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