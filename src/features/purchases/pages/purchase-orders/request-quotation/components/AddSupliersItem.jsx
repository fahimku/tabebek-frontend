import { AddBox } from '@mui/icons-material'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import MuiSideModal from 'src/components/ui/MuiSideModal'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { GetSupliersRequestQuotation } from '../config/RequestQuotationApi'
import { useSelector } from 'react-redux'
import { IconButton } from '@mui/material'
import DataTable from 'react-data-table-component'
import { handleAddSupplierItem } from '../config/RequestQuotationSlice'
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate'
import DataTablePagination from 'src/components/ui/DataTablePagination'

const AddSupliersItem = ({ open, close, title, setIsDraft, isViewOnly }) => {

    const dispatch = useDispatch();

    const { supliersList } = useSelector(state => state.RequestQuotationSlice)

    useEffect(() => {
        const body = { search: "" }
        dispatch(GetSupliersRequestQuotation(body));

    }, [])

    // console.log(supliersList);

    const handleAddItem = (row) => {
        dispatch(handleAddSupplierItem(row))
        setIsDraft(true);
    }

    const tableColumns = [

        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => `VEND - ${row?.code}` || "-",
        },
        {
            name: "Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.name}` || "-"
        },
        {
            name: "Phone",
            sortable: false,
            omit: false,
            selector: (row) => row?.phone ? `${row?.phone}` : "-"
        },
        {
            name: "Email",
            sortable: false,
            omit: false,
            selector: (row) => row?.email ? `${row?.email}` : "-"
        },
        {
            name: "Action",
            button: true,
            selector: (row) => (
                <IconButton onClick={() => handleAddItem(row)} disabled={isViewOnly} >
                    <AddBox />
                </IconButton>
            )
        }

    ]
    return (
        <MuiSideModal open={open} title={title} close={close} >
            <DataTable
                data={supliersList?.data || []}
                columns={tableColumns}
                pagination
                paginationComponent={DataTablePagination}
                paginationTotalRows={supliersList?.total_rows}
                progressComponent={<LinearIndeterminate />}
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
        </MuiSideModal>
    )
}

export default AddSupliersItem