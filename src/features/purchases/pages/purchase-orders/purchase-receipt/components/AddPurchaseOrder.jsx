import React, { useCallback, useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { IconButton, Box } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { GetItemPurchaseReceipt , GetPurchaseReceiptFromPurchaseOrder, ViewPurchaseReceiptFromPurchaseOrder } from '../config/PurchaseReceiptApi';
import moment from 'moment';
// import { handleAddItemsPurchaseOrder } from '../config/PurchaseBillSlice';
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

const AddPurchaseOrder = ({ setIsDraft, watch }) => {
    const dispatch = useDispatch();

    const { purchaseReceiptOrderItemList } = useSelector(state => state.PurchaseReceiptSlice)
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);

    const body = {
        "start_point": page1,
        "limit": rowsPerPage,
        "required_by": "",
        "start_date": "",
        "end_date": "",
        "vendor_id": "",
        "business_unit_id": watch("business_unit_id")?.id || "",
        "status": "",
        "code": ""
    }

    const fetchList = () => {
        dispatch(GetItemPurchaseReceipt(body))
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
        dispatch(ViewPurchaseReceiptFromPurchaseOrder(row?.id)).unwrap().then(({ data }) => {
            if (data?.success) {
                // dispatch(handleAddItemsPurchaseOrder({
                //     check: "ADD_VENDOR_QOUTATION",
                //     newValue: data?.data,
                //     index,
                //     row
                // }))
                setIsDraft(true);
            }
        })

    }

    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row) => `PO - ${row?.code}` || "-",
            width: "6rem"
        },
        {
            name: "Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : "-"
        },
        {
            name: "Required Date",
            sortable: false,
            omit: false,
            selector: (row) => row?.required_by ? moment(row?.required_by).format("DD-MM-YYYY") : "-"
        },
        {
            name: t('Paid Status'),
            sortable: false,
            omit: false,
            wrap: true,
            cell: (row) => (
                <Box>
                    <StatusChip status={row?.paid_status} />
                </Box>
                ),
            selector: (row) => row?.paid_status,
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
                <IconButton onClick={() => handleAddNewVendorQoutation(row, index)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]
    return (

        <DataTable
            title={" "}
            data={purchaseReceiptOrderItemList?.data}
            columns={tableColumns}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={purchaseReceiptOrderItemList?.total_rows}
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

export default AddPurchaseOrder