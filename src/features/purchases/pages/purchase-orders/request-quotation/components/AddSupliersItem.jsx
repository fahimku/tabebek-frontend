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

const AddSupliersItem = ({ open, close, title }) => {

    const dispatch = useDispatch();

    const { supliersList } = useSelector(state => state.RequestQuotationSlice)
    
    useEffect(() => {
        const body = { search: "" }
        dispatch(GetSupliersRequestQuotation(body));
    
    }, [])

    // console.log(supliersList);

    const handleAddItem = (row) => {
        dispatch(handleAddSupplierItem(row))
    }

    const tableColumns = [
        
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.code}` || "",
        },
        {
            name: "Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.name}` || ""
        },
        {
            name: "Phone",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.phone}` || ""
        },
        {
            name: "email",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.email}` || ""
        },
        {
            name: "Action",
            button: true,
            selector:(row) => (
                <IconButton onClick={()=>handleAddItem(row)} >
                    <AddBox />
                </IconButton>
            )
        }

    ]
  return (
      <MuiSideModal open={open} title={title} close={close} >
          <DataTable
              data={supliersList || []}
              columns={tableColumns}
              customStyles={customStyles}
          />
    </MuiSideModal>
  )
}

export default AddSupliersItem