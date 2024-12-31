import React, { useEffect } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AddProductItemRequestQuotation, GetProductsRequstQuotation } from '../config/RequestQuotationApi';
import { IconButton } from '@mui/material';
import { AddBox } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const AddNewProductTable = () => {

    const dispatch = useDispatch();

    const { productsList } = useSelector(state => state.RequestQuotationSlice)

    useEffect(() => {
        const body = {
            "search": "",
            "start_point": 0,
            "limit": 10
        }
       dispatch(GetProductsRequstQuotation(body ))
    }, [])
    

    const handleAddProductsMaterial = (row) => {
        dispatch(AddProductItemRequestQuotation(row?.id))
    }
    
    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector:(_,index) => `${index + 1}` || ""
        },
        {
            name: "product Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name}` || "-"
        },
        {
            name: "Unit Type",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.unit_type}` || "-"
        },
        {
            name: "Sfda Code",
            sortable: false,
            omit: false,
            selector: row => `${row?.sfda_code }` || "-"
        },
        {
            name: "Actions",
            button: true,
            cell: row => (
                <IconButton onClick={()=> handleAddProductsMaterial(row)}>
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
              customStyles={customStyles}
          />
      
  )
}

export default AddNewProductTable