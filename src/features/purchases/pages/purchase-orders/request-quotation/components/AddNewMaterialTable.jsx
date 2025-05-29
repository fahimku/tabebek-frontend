import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"
import { AddProductMaterialRequestQuotation, GetMaterialRequestRequstQuotation } from "../config/RequestQuotationApi";
import { IconButton } from "@mui/material";
import { AddBox } from "@mui/icons-material";
import DataTable from "react-data-table-component";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import AddProductMaterialRequest from "./AddProductMaterialRequest";
import DataTablePagination from "src/components/ui/DataTablePagination";
import { LinearIndeterminate } from "src/components/ui/LinearIndeterminate";
import { toast } from 'react-toastify';

const AddNewMaterialTable = ({ setSelectedItem, setIsDraft, setOpenProductMaterialModal }) => {

    const dispatch = useDispatch();

    const { materialList } = useSelector(state => state.RequestQuotationSlice);

    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "start_point": page1,
        "limit": rowsPerPage,
        "code": "",
        "target_warehouse_id": "",
        // "business_unit_id": [watch("business_unit_id")?.id],
        "business_unit_id": "",
        "required_by": "",
        "transaction_date": "",
        "user_id": ""
    }

    const fetchList = () => {
        dispatch(GetMaterialRequestRequstQuotation(body))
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

    const handleAddMaterialRequest = (row) => {
        dispatch(AddProductMaterialRequestQuotation(row?.id)).unwrap()
        .then(({ data }) => {
          if (data?.success) {
            toast.success("Item added successfully")
              setIsDraft(true);
            }
          })
        // setOpenProductMaterialModal(false)
    }

    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row) => `MR - ${row?.code}` || "-",
            width: "6rem"
        },
        {
            name: "Purpose",
            sortable: false,
            omit: false,
            selector: (row) => row?.purpose || "-" || "-"
        },
        {
            name: "Scan Barcode",
            sortable: false,
            omit: false,
            selector: (row) => row?.scan_barcode || "-" || "-"
        },
        {
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            selector: row => row?.target_warehouse_information?.name || "-" || "-"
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
            cell: row => (
                <IconButton onClick={() => handleAddMaterialRequest(row)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]

    return (
        <DataTable
            title={" "}
            data={materialList?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={materialList?.total_rows}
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

export default AddNewMaterialTable