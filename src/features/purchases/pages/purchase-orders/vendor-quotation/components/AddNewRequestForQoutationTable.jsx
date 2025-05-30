import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"
import { IconButton, Box } from "@mui/material";
import { AddBox } from "@mui/icons-material";
import DataTable from "react-data-table-component";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import DataTablePagination from "src/components/ui/DataTablePagination";
import { LinearIndeterminate } from "src/components/ui/LinearIndeterminate";
import { AddProductRequestForQoutationVendorQuotation, AddSingleRequestForQoutationVendorQuotation, GetRequestForQoutationVendorQoutation } from "../config/VendorQoutationApi";
import moment from "moment";
import { handleAddProductVendorQoutation } from "../config/VendorQoutationSlice";
import MuiChip from 'src/components/form/MuiChip';
import { t } from 'i18next';

export const StatusChip = ({status}) => {
  var color = '';
  var bgColor = '';
  if (status === 'Received' || status === 'Approved' ) {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Pending') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  }
  else if (status === 'Partially Ordered') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  }
  else if (status === 'Ordered') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  }
  else if (status === 'Partially Received') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  }
  else if (status === 'Stopped') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  }
  
  else {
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
}

const AddNewRequestForQoutationTable = ({ watch, setIsDraft }) => {

    const dispatch = useDispatch();

    const { requestForQoutationVendorQoutation } = useSelector(state => state.VendorQoutationSlice);

    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "start_point": page1,
        "limit": rowsPerPage,
        "create_date": "",
        "required_by": "",
        "business_unit_id": "",
        "start_point": 0,
        "limit": 10,
        "code": "",
        "vendor_id": watch("vendor_id")?.id
    }

    const fetchList = () => {
        dispatch(GetRequestForQoutationVendorQoutation(body))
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

    const handleAddRequest = (row, index) => {
        // dispatch(AddSingleRequestForQoutationVendorQuotation(row?.id)).unwrap().then(({ data }) => {
        dispatch(AddProductRequestForQoutationVendorQuotation(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                dispatch(handleAddProductVendorQoutation({
                    check: "ADD_REQUEST_FOR_QOUTATION",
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
            selector: row => `RFQ - ${row?.code}` || "-",
            width: "6rem"
        },
        {
            name: "Request Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.request_date ? moment(row?.request_date).format("DD-MM-YYYY") : "-"
        },
        {
            name: "Create Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : "-"
        },
        {
            name: "Required By",
            sortable: false,
            omit: false,
            selector: row => row?.required_by ? moment(row?.required_by).format("DD-MM-YYYY") : "-"
        },
        {
            name: t('status'),
            sortable: false,
            omit: false,
            wrap: true,
            cell: (row) => (
                <Box>
                    <StatusChip status={row?.status} />
                </Box>
                ),
            selector: (row) => row?.status,
        },
        {
            name: "Actions",
            button: true,
            cell: (row, index) => (
                <IconButton onClick={() => handleAddRequest(row, index)} >
                    <AddBox />
                </IconButton>
            )
        }
    ]

    return (
        <DataTable
            title={" "}
            data={requestForQoutationVendorQoutation?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={requestForQoutationVendorQoutation?.total_rows}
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

export default AddNewRequestForQoutationTable